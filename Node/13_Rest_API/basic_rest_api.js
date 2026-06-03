const express = require('express');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// In-memory dtabase

let books = [
    { id : 1, title : '1984', author: 'George Orwell' },
    { id : 2, title : 'The Great Gatsby', author : 'F. Scott Fitzgerald' },
];

// Routes

// Get all books
app.get('/view_all_books',(req,res) => {
    res.json(books);
});

// Get a book by ID
app.get('/view_books/:id', (req,res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found!!!!');
    res.json(book);
});

// Create a new book
app.post('/create_books', (req,res) => {
    const book = {
        id : books.length + 1,
        title : req.body.title,
        author : req.body.author,
    };
    books.push(book);
    res.status(201).json(book);
});

// Update a book by ID
app.put('/update_books/:id', (res,req) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if(!book) return res.status(404).send('Book not found!!');

    book.title = req.body.title;
    book.author = req.body.author;
    res.json(book);
});

// Delete a book by ID
app.delete('/delete_books/:id', (req,res) =>{
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));

    if(bookIndex === -1) return res.status(404).send('Book not found!');

    const deleteBook = books.splice(bookIndex, 1);
    res.json(deleteBook);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 