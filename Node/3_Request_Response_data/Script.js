const http = require("http");

const server = http.createServer((req,res) => {         // createServer method is used to craete  a server locally
    res.write("<h1>This is Node.js</h1>");
    console.log(req.url);
    console.log("Test");
    res.end();

});

const PORT = process.env.PORT || 3001; 
// Evide 'env' environment is created when mongodb makes connection at that time a PORT number is created. 
// Aa port number use cheyyan venditt ann 'process.env.PORT' use cheyyunnath otherwise '3001' port numnber is used 

server.listen(PORT,() => console.log(`Server running on ${PORT}`))