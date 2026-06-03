const fs = require ('fs');

fs.writeFile('example.txt','I Love You', (err) =>{
    if(err){
        console.error('Error writing file : ',err);
        return;
    }
    console.log('File written successfully!');
});

// Output ---- File written successfully!