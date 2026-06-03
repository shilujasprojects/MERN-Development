const fs = require ('fs');

// Here a nested callback can seen - 3 files are reading at a time in nested way using fs.readFile inbuilt-function

fs.readFile('file1.txt','utf-8',(err,data1) =>{
    if (err) return console.error(err);

    fs.readFile('file2.txt','utf-8',(err,data2) =>{
        if(err) return console.error(err);

        fs.readFile('file3.txt','utf-8',(err,data3) =>{
            if(err) return console.error(err);

            console.log('All files read successfully....');
            console.log('\nFile 1 :',data1,'\n\n File 2 : ',data2,'\n\n File 3 : ',data3);
        });
        
    });
});

// Output :

// All files read successfully....

// File 1 : Hello, I'm Here to study Node JS

// Starts with basic to advanced classes

//  File 2 :  Good Morning ! , Where are you now??

// Hurry Up! Let's catch up Node JS classes

// Complete Node JS class within one week

//  File 3 :  Hey !!!, I'm married not single anymore.

// I'm 2 yaers married right now.