
const EventEmitter = require('events');         // Import the events module and store it in EventEmitter variable
const eventEmitter = new EventEmitter();        // Register an event listener - here using eventEmitter variable

eventEmitter.on('uploadStart', (fileName) => {     // Trigerring or action part : here - uploadStart is the user-build event name
    console.log(`Starting upload for ${fileName}`);
});

eventEmitter.on('uploadProgress', (progress) => {  // Trigerring or action part : here -uploadProgress is the user-build event name
    console.log(`Upload progress : ${progress}% `);
});

eventEmitter.on('uploadComplete', () => {       // Trigerring or action part : here - uploadComplete is the user-build event name
    console.log('Upload completed successfully!!');
});

// Stimulate Events

eventEmitter.emit('uploadStart', 'file.txt');   // Here 'file.txt' pass as parameter named fileName
eventEmitter.emit('uploadProgress', 50);         // Here '50' pass as parameter named progress
eventEmitter.emit('uploadProgress', 100);       // Here '100' pass as parameter named progress
eventEmitter.emit('uploadComplete');           // Here corresponding event action is performed

// Output be like :
 
// Starting upload for file.txt
// Upload progress : 50% 
// Upload progress : 100%
// Upload completed successfully!!