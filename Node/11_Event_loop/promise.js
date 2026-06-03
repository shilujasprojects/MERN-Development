
//  Promises and async/await in the Event loop
// Promises and async/await use the microtask queue, which has higher priority than the event loop phases. 
// Microtasks are executed right after the current operation completes and before moving to the next phase.

// Example :

console.log('Start....');

setTimeout(() => {
    console.log('Timeout Callback.');
});

Promise.resolve().then(() => {
    console.log('Promise Callback.');
});

console.log('End !!!!');

// The promise callback runs before the timeout beacuse it is placed in the microtask queue, which takes priority.

// Output :

// Start....
// End !!!!
// Promise Callback.
// Timeout Callback.