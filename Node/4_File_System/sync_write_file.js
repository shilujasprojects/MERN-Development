const fs = require('fs');

try{
    fs.writeFileSync('example_delete.txt','Hello Synchoronous World');
    console.log('File written successfully!');
} catch(err){
    console.error('Error writing files : ',err);
}

// Output : File written successfully!