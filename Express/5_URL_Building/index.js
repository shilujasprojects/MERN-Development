const express = require('express');

const app = express();

app.get('/:id([0-9]{4})', function(req,res){
    res.send("ID is : "+req.params.id);
});

// app.get('/users/:id', (req, res) => {
//     const id = req.params.id;
//     // Regex validation inside handler
//     if (/^\d{4}$/.test(id)) {
//         res.send(`Valid ID: ${id}`);
//     } else {
//         res.status(400).send('Invalid ID format. Must be 4 digits.');
//     }
// });


app.get('/users/:name/:id', function(req,res){
    res.send("User name is : "+req.params.name+"&\n ID is : "+req.params.id );
});

app.listen(3001);