// Use Named Functions : Break callbacks into separate named functions.

const fs = require('fs');

// Here inside readFile1() another function named readFile2() is called or invoked as nested way and only calls readFile1() to return 2 functions
//  at a time instaed of calling 2 functions separately.

function readFile1(){
    fs.readFile('file1.txt','utf-8',(err,data) =>{
        if(err) return console.error(err);
        console.log(' \n File 1 content :',data);
        readFile2();
    });
}

function readFile2(){
    fs.readFile('file2.txt','utf-8',(err,data) => {
        if(err) return console.error(err);
        console.log('\n File 2 Content :  ',data);

    });
}

readFile1();

// Output :

 
//  File 1 content : Hello, I'm Here to study Node JS

// Starts with basic to advanced classes

//  File 2 Content :   Good Morning ! , Where are you now??

// Hurry Up! Let's catch up Node JS classes

// Complete Node JS class within one week