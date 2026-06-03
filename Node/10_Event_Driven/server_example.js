const http = require('http');

const server = http.createServer((req,res) => {         // creating a server using http module and store it in server variable
    if (req.url === '/' ){
        res.writeHead(200, {'Content-Type' : 'text/plain'});
        res.end('Hello, World!!!!');
    }
});

server.on('request', (req) => {                         // here uer-built event name is 'request' ie., onRequest
    console.log(`Received request for : ${req.url}`);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

// Output : Server running at http://localhost:3000