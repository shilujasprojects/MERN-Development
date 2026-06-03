const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const dotenv = require ('dotenv');
const mongoose = require ('mongoose');
const jwt = require('jsonwebtoken');
const authMiddleware = require('./middleware/auth');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY ='b244cb128a0079e25f0a76b435acb21cfbefdc620d90c5dc74cfd1f1fdd0e433';

//Command for to get : SECRET_KEY
// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" 

// Middleware

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error : ", err));

// Uer Schema
const userSchema = new mongoose.Schema({
    name : String ,
    email : String ,
    password : String ,
});

// Model creation based on the userSchema created
const User = mongoose.model("User",userSchema);


// ********************** Register Route **********************

app.post("/register", async (req,res) => {
    try{
        const { name, email, password } = req.body;  // Get email,password,name from the form (browser)

        const existingUser = await User.findOne({ email });  // 
        if(existingUser) return res.status(400).json({ message : "User already exists" });

        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new User({ name, email, password : hashedPassword });
        await newUser.save();

        res.status(201).json({ message : "USer registered successfully!!!!" });
        
    } catch(error){
        res.status(500).json({ message :  err.message});
    }
});

// ********************** Login Route **********************

app.post("/login", async(req,res) => {
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email }); // all data from db under that email is get from here
        if(!user) return res.status(400).json({ message : "User not found!" });

        const isValid = await bcrypt.compare(password, user.password);  // user.password - from db schema(earlier save) , password - from user inputted in the browser and password is bcrypted here
        if(!isValid) return res.status(400).json({ message : "Invalid Credentials" });

        const token = jwt.sign({ id : user._id}, SECRET_KEY, { expiresIn : "1h" }); // id - key    token - global and can be accessible through props
        res.json({ token, user : { id: user._id, name : user.name, email: user.email } });


    } catch (err) {
        res.status(500).json({ message : err.message });
    }
});

app.get("/auth/user", authMiddleware, async (req, res) => {
    try{
        const user = await User.findById(req.user.id).select("-password");
        if(!user) return res.status(404).json({ message : "User not Found !!" });

        res.json(user);

    } catch(err){
        res.status(500).json({ message : err.message });
    }
});

// Start server 
app.listen(PORT, () => console.log(`Server running on PORT : ${PORT}`));