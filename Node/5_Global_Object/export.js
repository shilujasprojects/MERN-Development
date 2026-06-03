
// exports (and module.exports)
// In Node.js modules, exports is used to export values so that they can be accessed in other files.
// module.exports is the actual object that is returned when a  module is required.

// In a module file (myModule.js):

exports.greet = function(){
    console.log('Hello from myModule');
};

// In the main app file :

const myModule = require('./myModule');
myModule.greet();       // Output -- Hello from myModule
