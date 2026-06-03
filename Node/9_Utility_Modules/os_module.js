
// The os module provides information about the operating system.

// 1: os.arch() -- Returns the CPU architecture (of my computer).

const os = require('os');       // Importing os module
console.log(os.arch());     // Output : x64

// 2: os.platform() -- Returns the platform (of my computer).

console.log(os.platform());     // Output : win32, linux, etc..