const fs = require ('fs');

// console.log('File path Given : ./newDir/example.txt');


fs.access('./newDir/example.txt', fs.constants.F_OK, (err) =>{
    console.log(err ? 'File does not exist\n' : 'File Exists');           // Output ---- File Exists

});

// console.log('\nFile path Given : example.txt');

fs.access('example2.txt', fs.constants.F_OK, (err) =>{
    console.log(err ? 'File does not exist' : 'File Exists');           // Output ---- File does not exist

});