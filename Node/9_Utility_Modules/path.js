
// The path module provides  utilities for working with file and directory paths.

const path = require('path');       // Importing path module

// 1. path.join() -- Join multiple segments into a single normalized path.

console.log(path.join('/users', 'john', 'documents'));      // Output : \users\john\documents

// 2. path.resolve() -- Resolves a sequence of paths into an absolute path.

console.log(path.resolve('docs', 'file.txt'));      // Output : C:\Users\SHILU JAS\Desktop\web\Node\9_Utility_Modules\docs\file.txt ( /absolute/path/docs/file.txt )

// 3. path.basename() -- Returns the last portion of a path.

console.log(path.basename('/users/john/file.txt'));     // Output : file.txt

// 4. path.extname() -- Returns the extension of a file.

console.log(path.extname('file.txt'));          // Output : .txt

// 5. path.dirname() -- Returns the directory name of a path.

console.log(path.dirname('/users/john/file.txt'));       // Output : /users/john


