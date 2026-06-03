// Use Promises or Async/Await : Promises or async/await provide clear alternatives to callbacks.

// Note : Promises is the concept comes under async concept

// Promises have 3 steps : 
    // 1 - Initialization
    // 2 - Resolve / Execution
    // 3 - Rejection
// Normally Initialization and execution/resolve seen in single line. 

// For Example;  const data1 = await fs.readFile('file1.txt','utf8');
//   Here :  const data1 ---- Initialization is done 
//           await fs.readFile('file1.txt','utf8'); ---- resolve/execution is done using 'await' keyword

const fs = require('fs').promises;

async function readFile() {
    try{
        const data1 = await fs.readFile('file1.txt','utf8');
        const data2 = await fs.readFile('file2.txt','utf-8');
        console.log('\nFile 1 : ',data1,'\n\nFile 2 : ',data2);
    } catch(err){
        console.error(err);
    }
    
}

readFile();     // If we call this readFile() function then only output shows like this :

                // File 1 :  Hello, I'm Here to study Node JS

                // Starts with basic to advanced classes

                // File 2 :  Good Morning ! , Where are you now??

                // Hurry Up! Let's catch up Node JS classes

                // Complete Node JS class within one week


