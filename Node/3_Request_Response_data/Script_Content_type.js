// Set Content type in response 

const http = require("http");

const server = http.createServer((req,res) =>{
    // res.writeHead(200,{'Content-Type' : "text/html" });
    // res.end("<h1>Hello Shilu!!!!</h1>");

    res.writeHead(200,{'Content-Type' : "application/json"});
    res.end("Partner : Adhil PK");
});

const PORT = process.env.PORT || 3001;

server.listen(PORT,() => console.log(`Server running on ${PORT}`))