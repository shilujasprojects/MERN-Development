
// EventEmitter class : The EventEmitter class in Node.js provides the foundation for event-driven programming.

// 1. Basic Usage :


const EventEmitter = require('events');         // Import the events module and store it in EventEmitter variable
const eventEmitter = new EventEmitter();        // Register an event listener - here using eventEmitter variable


eventEmitter.on('greet', () => {                // Trigerring or action part : here - greet is the user-build event name
    console.log('Hello, World!!!!');            // When the user-build event greet is called then console.log() works
});

// Emit the event :

eventEmitter.emit('greet');         // Output : Hello, World!!!!

// here using emit the event name is called and vent action is performed 

//.on('greet') : it seems like onGreet() event ; like onClick event