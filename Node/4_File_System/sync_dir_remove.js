const fs = require('fs');

try{
    fs.rmdirSync('newDir3');
    console.log('Directory removed successfully!');
} catch(err){
    console.error('Error removing directory : ', err);
}

// Output :  Directory removed successfully!