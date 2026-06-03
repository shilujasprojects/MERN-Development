console.log('Start....');

setTimeout(() => {
    console.log('Timeout Callback.');
}, 0);

setImmediate(() => {
    console.log('Immediate Callback.');
});

console.log('End!!!!');

// setImmediate executes in the "Check" phase, which occurs after the "Poll" phase, where short setTimeout timers are queued.  

// Output :

// Start....
// End!!!!
// Timeout Callback.
// Immediate Callback.