const express = require('express');
const path = require('path'); // Importing path module

const app = express();
const port = 3001;

app.get('/',(req,res) => {
    res.sendFile(path.join(__dirname,'home.html'));   // sendFile() - Serving static files like HTML, CSS, JavaScript, and images.
});

app.get('/about',(req,res) => {
    res.sendFile(path.join(__dirname,'about.html'));
});

app.get('/product',(req,res) => {
    res.sendFile(path.join(__dirname,'product.html'));
});

app.get('/contact',(req,res) => {
    res.sendFile(path.join(__dirname,'contact.html'));
});

app.listen(port, () => {
    console.log(`App listening on Port : ${port}`);
});


// Output on terminal : App listening on PORT : 3001

// Output on brower :

// http://localhost:3001 : Home Product About Contact
//                         Home Page
//                         Learn More

// http://localhost:3001/product : Home Product About Contact
//                                 Product Page
//                                 Learn Product Used

// http://localhost:3001/about : Home Product About Contact
//                               About Page
//                               Learn About US

// http://localhost:3001/contact : Home Product About Contact
//                                 Contact Page
//                                 Learn Contact US