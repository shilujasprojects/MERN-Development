const express = require('express');
const app = express();
const port = 3001;        // port number

app.set('view engine','pug');                  // in-built line for template enginr for pug
app.set('views','./views_template');           // views = in-built keyword ;  views_template = directory name

app.get('/first_template', function(req,res){  // http://localhost:3001/first_template = first_template is the path shown in the browser
    res.render('first_view');                  // first_view = pug file name
});

app.listen(port, () => {
    console.log(`App listening on PORT : ${port}`);
});