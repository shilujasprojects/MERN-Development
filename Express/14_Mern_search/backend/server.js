const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  
})
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB connection error:", err));

// Define Schema & Model
const DataSchema = new mongoose.Schema({
  name: String,
  description: String,
});

const DataModel = mongoose.model("Data", DataSchema);

// Add Data (POST)
app.post("/add", async (req, res) => {
  try {
    const newData = new DataModel(req.body);
    await newData.save();
    res.status(201).json(newData);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get All Data / Search
app.get("/search", async (req, res) => {
  try {
    const { query } = req.query;

    const filter = query
      ? { name: { $regex: query, $options: "i" } } // Case-insensitive search
      : {};

    const data = await DataModel.find(filter);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));