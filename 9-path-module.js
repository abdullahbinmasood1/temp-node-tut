const path = require('path');
console.log(path.sep); // Output: / or \ (depending on the OS) 

// Path module provides utilities for working with file and directory paths

// Join paths together
const filePath = path.join('/content', 'subfolder', 'test.txt');
console.log(filePath);

// Base name of the file
const base = path.basename(filePath);
console.log(base); // Output: test.txt

// Absolute path
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute); // Output: Absolute path to the file
