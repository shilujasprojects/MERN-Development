const express = require('express');

const bodyParser = require('body-parser'); // Importing bodyParser module (Install them before usage) : user for middleware purpose
const multer = require('multer');   // Importing multer module (Install them before usage) : Used for image uploading purpose

// Store the module functionalities into a variable
const upload = multer();  
const app = express();   

// app.get('/', function(req,res){
//     res.render('index');
// });

// ------------ Setting the template engine ----------------------------------------

app.set('view engine', 'pug');             // Syntax form of template engine using pug (in-built line can't get changed)
app.set('views','./view_template_data');  // here : views = in-built keyword(can't get chenged)
                                         // ./view_template_data = directory name 

// ----------------------------------------------------


// ---------- Middleware : bodyParser ----------------

// For Parsing application/json

app.use(bodyParser.json());

// For parsing application/xwww-

app.use(bodyParser.urlencoded({ extended : true }));

// ----------------------------------------------------


// ---------- Image Upload : Multer ----------------

// Form-urlencoded

// For parsing multipart/form-data

app.use(upload.array());    // Uploading image in an array format
app.use(express.static('public'));      // 'public' is the location used for storing this uploading images

// here : above 2 lines are not necessary right now. ie; used for iamge upload purpose.
//  This 2 line can't be changed it is an inbuilt line

// ----------------------------------------------------

app.get('/home', function(req,res){     // index file location
    res.render('index');                //bindex = means index.pug file
});

app.post('/', function(req,res){
    console.log(req.body);        // Displays the body content in the terminal and console in the browser
    res.send("Received your request !!!!");  // Displays this message in the browser after the form is submitted from index.pug file
});

app.listen(3001);       // port number : 3001

// Output on terminal :  { firstname: 'shilu jas', lastname: 'adhil pk' }