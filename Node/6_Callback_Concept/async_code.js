const fs = require('fs');

// Asynchronous file read with a callback 

fs.readFile('example.txt','utf-8', (err,data) =>{
    if(err){
        console.error(err);
        return;             // return keyword not necessary here
    }
    console.log(data);
});

console.log('This line runs while the file is being read.\n');

// Output shows like this: 

// This line runs while the file is being read.

// Hiii, I'm Shilu Jas

// Currently done my PG under KTU University from KMCT School of Busineess

// Right now, doing internship course from zonemac solution.

