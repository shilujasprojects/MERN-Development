
// Web Modules in Node.js
// Node.js is widely used for building web applications and APIs. To facilitate these, it provides both core modules and 
// third-party modules for web development.

// --------------------------------------------------------------------------------------------------

// Here's an overview of essential web modules in Node.js :

// 1. HTTP Module : The http module is a core module for creating HTTP servers and clients. It allows you to build web servers
//                  and handle requests and responses.

const http = require('http');       // Importing http module (web module)

const server = http.createServer((req,res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type','text/plain');
    res.end('Hello, World!');
});

server.listen(3000, () =>{
    console.log('Server running at http://localhost:3000/');        // Output : Server running at http://localhost:3000/
});


// 2. HTTPS Module : The https module is similar to the http module but is used for secure communication over SSL/TLS.

// const https = require('https');          // Importing https module (web module)

// const fs = require('fs');

// // Load SSL certificate and key

// const options = {
//     key : fs.readFileSync('server.key'),
//     cert : fs.readFileSync('server.cert'),
// };

// const server2 = https.createServer(options, (req,res) => {
//     res.writeHead(200);
//     res.end('Hello, Secure World!!');
// });

// server2.listen(3001, () => {
//     console.log('HTTPS server running at https://localhost:3001/');
// });


// 3. URL Module -- The URL module is used to parse and construct URLS.

const url = require('url');     // Importing url module

const parseUrl = url.parse('https://example.com/path?name=John&age=30', true);

console.log(parseUrl.query);        // Output : [Object: null prototype] { name: 'John', age: '30' }