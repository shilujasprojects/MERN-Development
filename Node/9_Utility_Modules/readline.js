//  The readline module allows for reading data from a readable stream (like process.stdin).

// when data is inputted, same time output of that input data is generated.

const readline = require('readline');       // Importing readline module

const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

r1.question('What is your name? ', (answer) =>{
    console.log(`Hello, ${answer}!`);
    r1.close();
});

// Output be like :

// What is your name? Shilu Jas
// Hello, Shilu Jas!