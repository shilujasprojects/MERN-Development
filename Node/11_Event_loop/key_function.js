
// setTimeout : Executes after a specified delay (minimum delay is not guaranteed due to the event loop's state).

// setImmediate : Executes in the next iteration of the event loop, after I/O events.

// process.nextTick : A special function in Node.js that queues a callback to execute immediately after the current operation and before 
// any I/O or timers.


console.log('Start....');

process.nextTick(() => {
    console.log('Next Tick.');
});

console.log('End !!!!');

// Output :

// Start....
// End!!!!
// Timeout Callback.
// Immediate Callback.
