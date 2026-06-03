// The url module provides utilities for URL resolution and parsing.

const url = require('url');     // Importing url module

// 1: url.parse() -- Parses a URL into its components.

const parseURL = url.parse('https://example.com/path?name=John'); // url passing to parseURL variable
console.log(parseURL.query);        // Output : name=John

// 2: url.format() -- Formats a URL object into a URL string.

const formattedURL = url.format({  // Providing the format of the url that need to be displayed
    protocol : 'https',
    hostname : 'example.com',
    path : '/path',
    query : { name : 'John' }
});

console.log(formattedURL);      // Output : https://example.com?name=John