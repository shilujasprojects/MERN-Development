//  Set Content Type

const http = require("http");
const fs = require("fs");       // fs used for reading data from a file
const path = require("path");   // path of the file 

const server = http.createServer((req,res) => {
    if (req.url ==="/"){
        fs.readFile(path.join(__dirname,"Views","index.html"),"utf8",(err,data) =>{
            if (err) throw err;
            res.writeHead(200,{"Content_Type": "text/html"});
            res.end(data);
        });
    }
    if(req.url === '/contact'){
        fs.readFile(path.join(__dirname,"Views","contact.html"),"utf8",(err,data) => {
            // _dirname - package name 
            // Views - folder name , conatct.html and index.html - page name inside  the Views folder
            // utf-8  : used for type conversion
            // data - used as parameter to fetch the data from respective page like index.html or conatct.html
            // err - used as parameter to throw err when issues happens during data fetch
            // Content_type -  to mention type of data to be passed as extension like text/html 
            if(err) throw err;
            res.writeHead(200,{"Content_type":"text/html"});
            res.end(data);
        });
    }
});

const PORT = process.env.PORT || 3001;

server.listen(PORT,() => console.log(`Server running on ${PORT}`))
