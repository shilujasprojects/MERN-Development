const fs = require('fs');

// fs.writeFile('example.txt', 'Just for to delete the file for demonstration', (err) =>{
//     if(err){
//         console.log("Error creating file : ",err);
//     }
//     console.log("example.txt file is created ");

// });


fs.unlink('example.txt', (err) =>{
    if(err){
        console.log('Error deleting file : ',err);
        return;
    }
    console.log('File deleted successfully ....');
});

// Output : File deleted successfully ....