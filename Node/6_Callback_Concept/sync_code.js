const fs = require('fs');

// Synchronous file read

const data = fs.readFileSync('example.txt','utf-8');    // Here 'readFileSync' is the inbuilt-function of reading file in sync. 
                                                        //  Noramlly sync is not used nowadays, mostly async is seen everywhere.
console.log(data);

console.log('\n\n----This line will run after file reading.----');

// Output :

// Hiii, I'm Shilu Jas

// Currently done my PG under KTU University from KMCT School of Busineess

// Right now, doing internship course from zonemac solution.


// ----This line will run after file reading.----