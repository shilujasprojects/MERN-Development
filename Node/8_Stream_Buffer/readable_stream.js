const fs = require('fs');

// Create a readable stream

const readable = fs.createReadStream('./example.txt', { encoding : 'utf-8'});

readable.on('data', (chunk) => {
    console.log('\nReceived chunk : ',chunk);
});

readable.on('end', () => {
    console.log('\nFinished reading.');
});

// Output be like :-

// Received chunk :  Hiii, I'm Shilu Jas

// Currently done my PG under KTU University from KMCT School of Busineess

// Right now, doing internship course from zonemac solution.

// Finished reading.