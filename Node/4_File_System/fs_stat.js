// The fs.stat method retrieves information about a file or directory.
// stats.isFile() : Checks if it's a file.
// stats.isDirectory() : Check if it's a directory. 

const fs = require('fs');

fs.stat('new text.txt', (err,stats) =>{
    if(err){
        console.error('Error getting file stats : ',err);
        return;
    }
    console.log('File Stats : ',stats);
});


// Output :

// File Stats :  Stats {
//   dev: 1554456995,
//   mode: 33206,
//   nlink: 1,
//   uid: 0,
//   gid: 0,
//   rdev: 0,
//   blksize: 4096,
//   ino: 27584547717729936,
//   size: 33,
//   blocks: 0,
//   atimeMs: 1771832130826.8525,
//   mtimeMs: 1771831893877.8406,
//   ctimeMs: 1771831893877.8406,
//   birthtimeMs: 1771395286421.9805
// }
