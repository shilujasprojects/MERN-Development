const fs = require("fs");

// Rename File

fs.rename('./old text','text.txt',(err) => {
    if(err){
        console.log(err);
    }
    console.log("File Renamed....");
});


// Output : File Renamed....