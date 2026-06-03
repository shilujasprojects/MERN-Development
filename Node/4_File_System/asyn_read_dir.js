const fs = require('fs');

fs.readdir('newDir', (err,files) =>{
    if(err){
        console.error('Error reading directory : ',err);
        return;
    }
    console.log('Directory contents : ',files);
});

// Output ---- Directory contents :  [ 'example.txt' ]