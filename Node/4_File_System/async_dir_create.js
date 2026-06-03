const fs = require ('fs');

fs.mkdir('newDir2', { recursive : true }, (err) => {
    if(err){
        console.error('Error creating directory : ',err);
        return;
    }
    console.log('Directory created successfully!');
});

// Output :  Directory created successfully!