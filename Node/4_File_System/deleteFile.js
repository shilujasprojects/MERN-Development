

const fs = require("fs");

// Delete File

fs.unlink('./text.txt',(err) =>{
    if(err){
        console.log(err);
    }
    console.log("File Deleted!!!!");
});


// Output : File Deleted!!!!