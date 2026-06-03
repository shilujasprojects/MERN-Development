const fs = require('fs');

fs.appendFile('text.txt', '\nAdditional data!', (err) =>{
    if(err){
        console.error('Error appending files : ',err);
        return;
    }
    console.log('Data appended successfully!!!!');
});

// Output :  Data appended successfully!!!!