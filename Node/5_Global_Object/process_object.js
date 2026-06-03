// The process object provides information about the current Node.js process and environment.

// Common Properties & Methods :

// 1. process.argv ---- An array containing the command-line arguments passed to the Node.js script.

console.log(process.argv);      // Example : node app.js arg1 arg 2

// 2. process.env ---- Contain environment variables.

console.log(process.env.NODE_ENV);      // Example : Development or Production

// 3. process.exit() ---- Ends the process with a specified exit code.

process.exit(1);        // Exits with status code 1 (error)

// 4. process.memoryUsage() ---- Returns the memory usage of the Node.js process.

console.log(process.memoryUsage());

// 5. process.on('exit' , callback) ---- Attaches an exit event listener to clean up resources before the application exits.

process.on('exit', () =>{
    console.log('This process is about to exit.');
});
