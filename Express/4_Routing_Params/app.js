const express = require('express');

const app = express();
const port = 3001;

// ----------------- Static Data Path -------------------------------------

app.get('/product/laptop',(req,res) => {
    res.send('Laptop Page');  // send() - Sending plain text, HTML strings, or JSON data.
});

app.get('/product/mobile',(req,res) =>{
    res.send('Mobile Page');
});

// ------------------ Dynamic Data Path and fetch data using Params --------------- 
// params enna keyword use cheyyunnath when more data values is present and to fetch that data

app.get('/product/:category',(req,res) => {
    const {category} = req.params;      // const {variable_name} = req.params; -- express object declaration format 

    if(category === 'laptop'){
        res.send('Laptop Page');
    } else if(category === 'mobile'){
        res.send('Mobile Page');
    } else{
        res.send('Other Category Products!!')
    }
});


// ----------------Params use cheyyuth 2 parameterilekk more data values fetch cheyyunnath ----------------------

app.get('/product/:category/:brand', (req,res) => {
    const {category} = req.params;  // express variable declaration
    const {brand} = req.params;     // express variable declaration

    res.send(`Product Category : ${category} and Brand : ${brand} `);
});

// ------------------Direct Calling without initializing to a variable (using -) -----------------------
// We can direct call cheyyam when one or two value mathram pramas ayyitt vilikaan annekil

app.get('/flights/:from-:to', (req,res) => {
    res.send(`Flights from ${req.params.from} to ${req.params.to}`);
});

// -----------------------Direct Calling without initializing to a variable( using . )-----------------------

app.get('/place/:state.:district', (req,res) => {
    res.send(`State : ${req.params.state} , District : ${req.params.district}`);
});


app.listen(port, () => {
    console.log(`App listening on PORT : ${port}`);
});


// Output on terminal : App listening on PORT : 3001

// Output on brower :

// http://localhost:3001/product/laptop : Laptop Page
// http://localhost:3001/product/mobile : Mobile Page

// http://localhost:3001/product/sa = Other Category Products!!

// http://localhost:3001/product/mobile/samsung = Product Category : mobile and Brand : samsung

// http://localhost:3001/flights/kozhikode-kannur = Flights from kozhikode to kannur

// http://localhost:3001/place/kerala.kochi = State : kerala , District : kochi