
// In Node.js, the EventEmitter is a core class provided by the events module. It allows you to implement the event-driven programming 
// paradigm by :

// Emitting events when certain actions occur.
// Registering listeners (or handlers) to respond to those events.

// 1. Basics of EventEmitter : To use the EventEmitter class 

// Import the events module.
// Create an instance of EventEmitter.
// Use its methods to emit and listen for EventSource.


// 2. Example Usage :

// Creating and Emitting an Event

const EventEmitter = require('events');

// Create an instance of EventEmitter

const eventEmitter = new EventEmitter();

// Register an event Listener

eventEmitter.on('greet',(name) => {
    console.log(`Hello, ${name}! `);
});

// Emit the event

eventEmitter.emit('greet','Alice');

// Output : Hello, Alice! 