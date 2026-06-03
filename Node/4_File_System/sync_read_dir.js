const fs = require('fs');

try{
    const files = fs.readdirSync('./newDir3');
    console.log('Directory contents : ',files);
} catch(err){
    console.error('Error reading directory : ',err);
}

// Output :  Directory contents :  [ 'example2.txt' ]