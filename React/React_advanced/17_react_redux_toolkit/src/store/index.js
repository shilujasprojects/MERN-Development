import { configureStore, createSlice,  } from '@reduxjs/toolkit';

const counterSlice = createSlice ({
    name : 'counter',   // Slice name , Action types auto-generate cheyyan vendi
    initialState : {count : 0 },     // Redux store start cheyyumbo default state
    reducers : {                                                                 
        increment(state,action){                 // action = dispatched action , state = current Redux state 
            state.count++;              
        },
        decrement(state,action){
            state.count--;
        },
        addBy(state,action){
            state.count += action.payload;      // payload = extra data
            
        },
    }
});

// createSlice = Redux logic (state + reducer + actions) ellam oru place-il ezhuthanulla shortcut.

export const actions = counterSlice.actions;

const store = configureStore({              // Redux store creation
    reducer:counterSlice.reducer            // counterSlice.reducer = reducer function
});


export default store;

// Think like this 👇

// createSlice = state + reducer + actions together

// reducers = state change logic

// actions = auto generated

// configureStore = Redux store setup