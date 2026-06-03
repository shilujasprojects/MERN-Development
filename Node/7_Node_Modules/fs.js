const fs = require ('fs');

// Write to a file 

fs.writeFileSync('example.txt','Hello, Node JS!!');      // writeFileSync() : used for writing a file with sync
console.log('\nexample.txt is created....\n')

// Read to a file

const data = fs.readFileSync('example.txt','utf-8');      // readFileSync() : used for reading a file with sync
console.log('File content of example.txt : ',data);      // Output ---- Hello, Node JS!!
