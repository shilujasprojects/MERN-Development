//  setTimeout() and setInterval() method

// Both of these are global functions used for scheduling tasks:
//  * setTimeout(callback, delay) -- Executes the callback after a specified delay.
//  * setInterval(callback, interval) -- Executes the callback repeatedly after a specified interval

setTimeout(() =>{
    console.log('Executed after 2 seconds');
},2000);

setInterval(() =>{
    console.log('Executed after every 3 seconds');
},3000);


// clearTimeout() and clearInterval() method
// These are the functions that are used to cancel the respective setTimeout() and setInterval() calls.

const timeOutID = setTimeout(() =>{
    console.log('This will not be executed!!!!');
},5000);

clearTimeout(timeOutID);        // Cancels the timeout
