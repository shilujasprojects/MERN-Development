const fs = require('fs');

const readable = fs.createReadStream('./example.txt');
const writable = fs.createWriteStream('./output.txt');


// Pipe data from readable to writable

readable.pipe(writable);  // Replace file content from readable to writtable 

console.log('Data has been piped.');        // Output : Data has been piped.



// ----------- User Perspective -----------

// const fs = require('fs');

// Step 1: Read and display example.txt content
// fs.readFile('example.txt', 'utf-8', (err, data) => {
//     if (err) throw err;
//     console.log("Initial content of example.txt:\n", data);

    // Step 2: Create readable and writable streams
    // const readable = fs.createReadStream('example.txt');
    // const writable = fs.createWriteStream('output.txt');

    // Step 3: Pipe data from readable to writable
    // readable.pipe(writable);

    // Step 4: After piping is done, read and display output.txt
//     writable.on('finish', () => {
//         console.log('\nData has been piped to output.txt successfully.');

//         fs.readFile('output.txt', 'utf-8', (err, outputData) => {
//             if (err) throw err;
//             console.log("\nContent of output.txt after piping:\n", outputData);
//         });
//     });
// });