
//  Util Module -- The util module provides utilities for debugging and other functionalities.

const util = require('util');  // Importing util module

// 1: util.format()

const formattedString = util.format('%s is %d years old.','Alice',25);

console.log(formattedString);       // Output : Alice is 25 years old.


// 2: util.promisify() -- Converts callback-based functions into Promise-based ones.

const fs = require('fs');
// const util = require('util');

const readFile = util.promisify(fs.readFile);

readFile('example.txt','utf-8')
    .then(data => console.log('\nFile Content of example.txt : ',data))
    .catch(err => console.error(err));

//  Output be like :

//     File Content of example.txt :  Hiii, I'm Shilu Jas

//     Currently done my PG under KTU University from KMCT School of Busineess

//      Right now, doing internship course from zonemac solution.



// 3: util.callbackify() -- Converts a Promise-based function into a callback-style function.

// const util = require('util');

async function asyncFunction(){
    return 'Hello, World!';
}

const callbackFunction = util.callbackify(asyncFunction);

callbackFunction((err, result) => {
    if (err) throw err;
    console.log(result);        // Output : Hello, World!
});


// 4: util.types -- Provides utilities to detect specific object types.

// const util = require('util');

console.log(util.types.isDate(new Date()));   // Output : true
console.log(util.types.isDate({}));     // Output : false


// ------------------------------------------------------------------

// Entire Output be like :

// Alice is 25 years old.
// true
// false
// Hello, World!

// File Content of example.txt :  Hiii, I'm Shilu Jas

// Currently done my PG under KTU University from KMCT School of Busineess

// Right now, doing internship course from zonemac solution.