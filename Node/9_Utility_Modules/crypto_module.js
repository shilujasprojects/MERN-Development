// The crypto module provides crytographic functionality, such as hashing and encryptyion. ( Mainly used for password encryption)

const crypto = require('crypto');       // Importing crypto module 

const hash = crypto.createHash('sha256').update('Hello').digest('hex');    // createHash('sha256') and digest('hex') -- format syntax
                                                                          // update('Hello') -- need to be encrypted word

console.log(hash);   // output : A hashed string -- 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969