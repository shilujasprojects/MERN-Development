// If you run a long-running synchronous task, the event loop is blocked, preventing it from handling other tasks.

console.log('Start....');

for( let i=0; i < 1e9; i++) {}      // Heavy Computation

console.log('End!!!!');

// Use asynchronous methods or workers for heavy computations.

// Output be like :

// Start....
// End!!!!