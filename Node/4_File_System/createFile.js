// fs is the file system node module

const fs = require("fs");

// Create File
fs.writeFile(
    'new text.txt',
    'This is a file created by node.js',
    (err) =>{
        if(err){
            console.log(err);
        }
        console.log("File Created");
    }
);

// Output :  File Created

