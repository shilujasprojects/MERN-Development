function greet(name, callback){
    console.log(`Hello, ${name}!`);
    callback();
}

greet('Alice', () =>{                               // here ()=>{} is considered as the callback() and call them as parameter in greet()
    console.log('This is the callback function.');  // and callback() returns the console message through greet()   

});

// Output :

// Hello, Alice!
// This is the callback function.
