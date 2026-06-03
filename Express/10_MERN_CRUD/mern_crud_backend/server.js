const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const path = require("path");

dotenv.config();        // Load variables from .env file and make them accessible using process.env.
const app = express();   // creates the Express server
const PORT = process.env.PORT || 5000;  // use PORT from environment variables, otherwise use 5000.

// Middleware 

app.use(cors());

// Frontend                     	Backend
// http://localhost:3000 (React)	http://localhost:8000 (Express)

// Even though both are localhost, they have different ports, so the browser blocks the request for security

app.use(express.json());  // This middleware allows Express to read JSON data from request bodies.
app.use("/uploads", express.static("uploads"));    // Used to serve static files like images; makes the uploads folder publicly accessible


// MongoDB Connection

mongoose.connect(process.env.MONGO_URI, {  // Connect the Node.js application to MongoDB database
  

}).then(() => console.log("MongoDB Connected"))  // If the connection is successful then print console message 
.catch((err) => console.log("MongoDB connection error : ",err));  // If the connection fails, it prints the error.

// Define schema and model

const taskSchema = new mongoose.Schema({        // Schema  used to define the structure of documents in a MongoDB collection or table.
    title : String,
    description : String,
    image : String,         // Store image path
});

const Task = mongoose.model("Task", taskSchema);  // Creates a model to interact with the "tasks" collection in MongoDB.

// Task ann model name (since model name should be singular) then table name or collection name should be plural automatically as tasks

// Multer configuration for image uploads

const storage = multer.diskStorage({
    destination : "./uploads",        // Folder where uploaded files will be stored
    filename : (req, file, cb) => {   // cb - Callback function used to return the filename ; file - Information about the uploaded file
        // A function where Multer gives request data and file details, and you return the final filename using cb().

        cb(null, Date.now() + path.extname(file.originalname));     // Unique filename   
        // Set a unique filename for the uploaded file
        // Date.now() → current timestamp to avoid duplicate names
        // path.extname(file.originalname) → keeps original file extension (.jpg, .png etc.)
    },
});

// User uploads image
//         │
//         ▼
// Multer calls filename(req,file,cb)
//         │
//         ▼
// You generate filename
//         │
//         ▼
// cb(null, filename)
//         │
//         ▼
// File saved in uploads folder

const upload = multer({storage});  // Create Multer middleware using the defined storage settings

// Routes

// Get all tasks
app.get("/tasks", async (req, res) => {         // API route to get all tasks
    try{
        const tasks = await Task.find();        // Fetch all documents(records/rows) from the "tasks" collection
        res.json(tasks);                       // Send tasks as JSON response
    } catch (err) {
        res.status(500).json({ message : err.message });   // Server error
    }
});

// Add a task with image - AddTask.js file
app.post("/tasks", upload.single("image"), async (req, res) =>{      

    // upload.single("image") → Multer middleware to handle single file upload from field "image" 
    // task variable stores the Task model datas 

    const task = new Task({     // Create a new document(record/row) using Task model
        title : req.body.title,  // Getting the data from the frontend using req.body
        description : req.body.description,
        image : req.file ? `/uploads/${req.file.filename}` : null,      // Save image path - Save uploaded image path if file exists
    });

    try{
        const newTask = await task.save();   // task variable is saved and store the response into newtask variable ( ie; Save the task document to MongoDB)
        res.status(201).json(newTask);          // Send saved task as response with status 201 (Created)
    } catch (err) {
        res.status(400).json({ message : err.message });  // Send error response if something fails
    }
});

// Get a task by ID
app.get("/tasks/:id", async (req, res) => {         // :id → route parameter 
    try{
        const task = await Task.findById(req.params.id);    // Find task using ID from URL(eg: GET http://localhost:8000/tasks/665ab1e)
        res.json(task);     // Send task as JSON response
    } catch (err) {
        res.status(404).json({ message : "Task not found!!!!"});         // Send error if task not found
    } 
});

// Update a task with image
app.put("/tasks/:id", upload.single("image"), async (req, res) => {
    try {
        const updateData = {         // Object to store updated fields
            title : req.body.title,     // Updated title
            description : req.body.description,     // Updated description
        };

        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;     // Update image if new one is uploaded
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,  // Task ID
            updateData,     // // New data
            { new : true }  // Return updated document(record/row)
        ); 
        res.json(task);     // Send updated task response
    } catch (err) {
        res.status(400).json({ message : err.message });  // Error response
    }
});

// Delete a task
app.delete("/tasks/:id", async (req, res) => {      // Based on id passed as params the record form collection(table) get deleted 
    try{
        await Task.findByIdAndDelete(req.params.id);         // Delete task using ID
        res.json({ message : "Task deleted" });                // Send success message
    } catch (err) {
        res.status(400).json({ message : err.message });        // Error response
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on PORT : ${PORT}`)
})