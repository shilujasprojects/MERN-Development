// fs is the file system node module

const fs = require("fs");

// Read File

fs.readFile("./new text.txt","utf-8",function(err,data){
    if (err){
        console.error(err);
    }
    console.log(data)
});

// Output : This is a file created by node.js

