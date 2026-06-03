
// The Net module in Node.js provides an asynchronous network API for creating servers and clients. It is useful for building 
// TCP/IP and IPC (Inter-Process Communication) servers and clients.

// Create TCP servers and listen for connections.
// Create TCP clients to connect to servers.
// Handle network sockets for data transfer.
// Event driven API to manage connections, data and errors.


// Basic TCP server
// ------------------------------------------

const netw = require('net');        // Importing net module

// Create a server
const server = netw.createServer((socket) =>{
    console.log('Client connected.');

    // Handle incoming data from the client
    socket.on('data', (data) =>{
        console.log('Received from client : ',data.toString());
        socket.write('Hello from server!!\n');
    });

    // Handle Client disconnection
    socket.on('end', () =>{
        console.log('Client disconnected.');
    });
});

// Start the server
server.listen(3000, () => {
    console.log('Server listening on port 3000.');
});



// Basic TCP client
// ---------------------------------------------

const network = require('net');

// Create a client and connect to the server

const client = network.createConnection({ port : 3000 }, () =>{
    console.log('\nConnected to server.');
    client.write('Hello from client!');
});

// Handle data from the server

client.on('data', (data) => {
    console.log('Received from server : ',data.toString());
    client.end();   // Close the connection.
});

// Handle connection closure

client.on('end', () =>{
    console.log('Disconnected from server.');
});


// Output be like :

// Server listening on port 3000.
// Client connected.

// Connected to server.
// Received from client :  Hello from client!
// Received from server :  Hello from server!!

// Client disconnected.
// Disconnected from server.