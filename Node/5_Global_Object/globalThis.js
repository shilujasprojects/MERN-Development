// globalThis is a universal refrence to the global object. It works in all environment, whether Node.js, browsers, or web workers.

console.log(globalThis === global );    // outpout -- true (in Node.js)

