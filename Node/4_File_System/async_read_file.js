const fs = require ('fs');

fs.readFile('text.txt','utf-8',(err,data) => {
    if(err) {
        console.error('Error reading file : ',err);
        return;
    }
    console.log('File contents : \n ',data);
});

// Output :

// File contents : 
//   This is file created bu node js
// Additional data! --- this line is appended from appendData.js file
// Additional data!
