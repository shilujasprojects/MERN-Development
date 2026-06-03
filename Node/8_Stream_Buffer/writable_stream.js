const fs = require('fs');

// Create a writable stream

const writable = fs.createWriteStream('./output.txt');

writable.write('Hello World! \n');
writable.write('Stream example. \n');
writable.write('Goodbye!!!\n');
writable.write('Data written to file.');
console.log('\nWritten data successfully to output.txt file');

//Read output.txt file 

const data = fs.readFile('output.txt','utf-8',(err,data) =>{
    if(err) throw err;
    console.log("\n File Content : \n\n",data);
});

// Output be like :

// Written data successfully to output.txt file

//  File Content :

//  Hello World!
// Stream example.
// Goodbye!!!
// Data written to file.