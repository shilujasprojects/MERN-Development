// The events module allows you to create, listen to, and manage custom events.

const EventEmitter = require('events');     // Importing events module

const emitter = new EventEmitter();         // Registering

emitter.on('event', () =>{                 // Trigerring or action part
    console.log('An event occured!');
});

emitter.emit('event');      // Output : An event occured!
