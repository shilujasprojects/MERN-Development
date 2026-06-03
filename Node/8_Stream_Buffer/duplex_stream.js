// Duplex stream -- both read and write stream is done simultaneousily (at a time)

const { Duplex } = require('stream');

const duplexStream = new Duplex({
    write(chunk, encoding, callback){           // Write stream , chunk - data 
        console.log('Writing : ',chunk.toString());
        callback();
    },  
    read(size) {                               // Read stream
        this.push('Data from duplex stream.');      // push : general in-built function
        this.push(null);        // No more data - due to 'null' value push
    },
});

duplexStream.write('Hello');
duplexStream.on('data',(chunk) => console.log(chunk.toString()));

// Output :  Writing :  Hello
//           Data from duplex stream.

