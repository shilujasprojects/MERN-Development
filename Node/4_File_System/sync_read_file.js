const fs = require ('fs');

try{
    const data = fs.readFileSync('example_delete.txt','utf-8');
    console.log('File Contents : \n',data);

} catch(err){
    console.error('Error reading files : ',err);
}

// Output :

// File Contents : 
//  Hello Synchoronous World