const fs = require('fs');

const writableStream = fs.createWriteStream('output2.txt');

writableStream.write('First line \n');
writableStream.write('Second line \n');
writableStream.end('Done writing!!!!');
console.log('File written using streams.');

// Output :  File written using streams.