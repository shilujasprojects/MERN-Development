const fs = require ('fs');

fs.watch('output.txt', (eventType, filename) =>{

    console.log(`File ${filename} changed.\n Event Type : ${eventType}`);
});