// Middleware act as a mediator between client and server

// Middleware Usage explaining as example :
// Namal login pagil keyarii username and password addich njn ente dashboardilekk enter ayyi, then njn logout akki
// currently njn ippom logout state ann ullath. ennittum njn browseril keyarii athilee back button click cheyyuthu.. 
// annapppom njn ente dashboard pagilekk return akkunnedekil that means middleware is not setup (ee purposinokke vendii ann 
// middleware use cheyyunnath)

const express = require('express');
const bodyparser = require('body-parser');      // Inbuilt middleware module -- evide ippom use akkunilla

const app = express();
const port = 3001;

app.use(function(req,res,next){             // app.use() - middleware ezhuthaanulla method
    console.log("Middleware worked....");
    next();                      // next - next stepilekk pokaan vendii ann next() method vilikunnath
                       // Evide 'next' keyword use cheyyuthilenkil middleware functionil stuck akkum like loop repeatation
                                // another functionilekk pokilla
});

app.get('/',(re,res) => {
    res.send('Index Page');
});

app.get('/students', function(req,res){     
    console.log(req.body);                  // ee console work akkilla evide; becoz page data illathath kond
    res.send('Students Page');  // ee text work akkum
});

app.listen(port, () => {
    console.log(`App listening on PORT : ${port}`);
});



// Output on terminal : App listening on PORT : 
//                      Middleware worked....  = when http://localhost:3001/ is used
//                      Middleware worked....  = when http://localhost:3001/students is used
//                      undefined
//                      Middleware worked....  = when http://localhost:3001/ is used

// Output on brower :

// http://localhost:3001/ = Index Page

// http://localhost:3001/students = Students Page