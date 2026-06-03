
const fs =require("fs");

// append File

fs.appendFile(
    'old text',
    'This is file created bu node js',
    (err) =>{
        if(err){
            console.log(err);
        }
        console.log("File appended");
    }
);

// Output : File appended