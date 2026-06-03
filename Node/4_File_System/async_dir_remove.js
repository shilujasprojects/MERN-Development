const fs = require ('fs');

fs.rmdir('newDir2', (err) =>{
    if(err){
        console.error('Error removing directory : ', err);
        return;
    }
    console.log('Directory removed successfully!');
});

// Output : Directory removed successfully!