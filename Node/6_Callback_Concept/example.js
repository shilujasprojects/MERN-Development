const fs = require('fs');

// Callback function

function readFileCallback(err, data){
    if(err){
        console.error('Error reading file : ',err);
    } else {
        console.log('File Content : ',data);
    }
}

// Asynchronous file read 

fs.readFile('example.txt','utf-8',readFileCallback);        // here readFileCallback() is used to fetch the data from 'example.txt'

// Output :

// File Content :  Hiii, I'm Shilu Jas

// Currently done my PG under KTU University from KMCT School of Busineess

// Right now, doing internship course from zonemac solution.