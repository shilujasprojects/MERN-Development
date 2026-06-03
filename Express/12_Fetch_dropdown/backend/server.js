const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MONGODB Connected"))
.catch((err) => console.log("Error occured : ",err));

// Define schema and model
const ItemSchema = new mongoose.Schema({ name : String });
const Item = mongoose.model("Item", ItemSchema);

// API Route to get dropdown data
app.get("/api/items", async(req,res) => {
    try{
        const items = await Item.find();    // Item.find() → MongoDB il ninn array of items fetch cheyyum
        res.json(items);  // res.json(items) → ee array JSON format-il frontend-ilekk send cheyyum

    } catch(err){
        res.status(500).json({ message : err.message });
    }
});

// Start Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server Running on PORT ${PORT}.... `));
