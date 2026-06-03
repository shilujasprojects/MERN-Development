//  Schedules a callback to be executed  in the next iteration of the event loop, after the current event loop cycle.

setImmediate(() =>{
    console.log('Executed in the next iteration of the event loop.');
})