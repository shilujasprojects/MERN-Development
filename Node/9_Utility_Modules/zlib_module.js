
// The zlib module provides compression and decompression utilities.

const zlib = require('zlib');       // Importing zlib module -- to compress the file
const fs = require('fs');

const gzip = zlib.createGzip();     // Compress file creation
const input = fs.createReadStream('example.txt');   // file need to be compressed
const output = fs.createWriteStream('example.txt.gz');      // file compressed form 

input.pipe(gzip).pipe(output);      

// Output : example.txt.gz file create akkum 