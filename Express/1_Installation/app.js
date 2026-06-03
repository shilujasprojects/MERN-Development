// Express is the framework of Node JS

const express = require('express');     // Importing express

const app = express();  // Passing express functions into app variable
const PORT = 3001;      // Port value initializing

app.get('/',(req,res) => {
    res.send('Hello world from express!!!!');
});

app.listen(PORT,() => {
    console.log(`App listening on PORT : ${PORT}`);
});

// Output on terminal : App listening on PORT : 3001

// Output on brower http://localhost:3001/ : Hello world from express!!!!

// create new foldeer name : backend 
// then cd backend 
//