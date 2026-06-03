const http = require("node:http");

const server = http.createServer((request,response) => {
    response.writeHead(200);
    response.end("Hello Server!!!!"); 
    // When enter http://localhost:3000/ like this in the web browser it shows Hello Server!!!!; respond.end is used to show the written sentence in the local server that we created  
});

server.listen(3000,() => {
    console.log("Server running on port 3000");
});