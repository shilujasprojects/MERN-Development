const fs = require('fs');

try{
    fs.unlinkSync('example_delete.txt');
    console.log('File deleted successfully!');
} catch(err){
    console.error('Error deleting file : ',err)
}

// Output :  File deleted successfully!
