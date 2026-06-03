const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MONGODB Connected"))
.catch((err) => console.log("Error Occured : ",err));

// mongoose.connect("mongodb://127.0.0.1:27017/roleAuth");

//Command for to get : SECRET_KEY
// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" 

const SECRET = 'ceeb45d8329c2dcd0add9cbd6096f05a6c4b286f5274e102be63385081f99124';

// ========= User Model ============

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    password : String,
    role : { type: String, default : "user" }   //user or aadmin
});

const User = mongoose.model("User", userSchema);

// ========= Middleware ==========

const authMiddleware = (req,res,next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if(!token) 
        return res.status(401).json({ msg : "No token"});

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ msg : "Invalid Token"});
    }
};

// ============ Role Middleware =======================

const roleMiddleware = (role) => (req,res,next) => {
    if(req.user.role !== role) {
        return res.status(403).json({ msg : "Access Denied"});
    }
    next();
}


// ============== Register ===============================

app.post("/register", async (req,res) => {
    const { name, email, password, role } = req.body;

    const hashed = await bcrypt.hash(password,10);

    const user = new User({
        name,
        email,
        password: hashed,
        role: role || "user"
    });

    await user.save();
    res.json({ msg : "User Registered"});
});

// ================== Login ======================

app.post("/login", async (req,res) => {
    const { email, password } = req.body;

    const user = await User.findOne({email});
    if(!user) return res.status(400).json({ msg : "User not Found!!!!"});

    const valid = await bcrypt.compare(password, user.password);
    if(!valid) return res.status(400).json({ msg : "Wrong Password" });

    const token = jwt.sign(
        { id : user._id, role: user.role },
        SECRET,
        { expiresIn : "1h"}
    );

    res.json({ token, role : user.role});
});


// ===================== Protected Routes ========================

app.get("/dashboard", authMiddleware, (req,res) => {
    res.json({ msg : "User Dashboard" , user: req.user });
});

app.get("/admin", authMiddleware, (req,res) => {
    res.json({ msg : "Admin Panel"});
});


app.listen(5000, () => console.log("Server Running"));
