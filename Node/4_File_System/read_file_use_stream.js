const fs = require('fs');
const readableStream = fs.createReadStream('output.txt', { encoding : 'utf-8' });

readableStream.on('data', (chunk) =>{
    console.log('Chunk received : ',chunk);
});

readableStream.on('end', () =>{
    console.log('\nFinished reading file.\n');
});

// Output :

// Chunk received :  First line 
// Second line
// Done writing!!!!

// Finished reading file.