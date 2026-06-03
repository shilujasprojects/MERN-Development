const { Transform } = require('stream');

const transformStream = new Transform({
    transform(chunk, encoding, callback){
        this.push(chunk.toString().toUpperCase());
        callback();
    },
});

process.stdin.pipe(transformStream).pipe(process.stdout);

//Output be like : 

// Hello Wrorld --- typed by user
// HELLO WRORLD --- auto generate in uppercase
// shilu jas here --- typed by user
// SHILU JAS HERE --- auto generate in uppercase