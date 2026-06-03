// Connecting to a database : For production-grade applications, replace the in-memory database with a real database, such as MongoDB or MYSQL.

// 1.Install Mongoose : 

//              npm install mongoose

// 2. Update the API to use MongoDB :

const mongoose = require('mongoose');

const express = require('express');

const app = express();

// Middleware to parse JSON
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/books')  //, {useNewUrlParser: true, useUnifiedTopology: true }
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB : ',err));

const bookSchema = new mongoose.Schema({
    title : { type : String, required : true },
    author : { type : String, required : true },
});

const Book = mongoose.model('Book', bookSchema);

// Update routes to use the database

// Get all books
app.get('/books', async(req,res) => {
    const books = await Book.find();
    res.json(books);
});

// Get a book by ID
app.get('/books/:id', async (req,res) => {
    const book = await Book.findById(req.params.id);

    if(!book) return res.status(404).send('Book not found!!!!');
    res.json(book);
});

// Create a book
app.post('/books', async (req,res) => {
    const book = new Book ({
        title : req.body.title,
        author : req.body.author,
    });
    await book.save();
    res.status(201).json(book);
});

// Update a book
app.put('/books/:id', async (req,res) => {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new : true });

    if(!book) return res.status(404).send('Book not found!!!');
    res.json(book);
});

// Delete a book
app.delete('/books/:id', async(req,res) => {
    const book = await Book.findByIdAndDelete(req.params.id);

    if(!book) return res.status(404).send('Book not found!!');
    res.json(book);
});


