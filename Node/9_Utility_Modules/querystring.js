
// The querystring module provides utilities for working with URL query strings.

const querystring = require('querystring');     // Importing querystring module

// 1: querystring.stringfy() -- Converts an object into a query string.

const query = querystring.stringify({ name : 'John', age: 30 });
console.log(query);     // Output : name=John&age=30

// 2: queryString.parse() -- Converts a query string into an object.

const query2 = querystring.parse('name=John&age=30');
console.log(query2);       // Output : [Object: null prototype] { name: 'John', age: '30' }