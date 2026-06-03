import React, { Component } from 'react';

class Controlled_component extends Component {

    constructor(props){
        super(props);

        // Initialize the state in the constructor

        this.state = {
            inputValue : ''          // This will hold the value of the input
        };
    }

     // Handle input change 
     handleChange = (event) =>{
        this.setState({ inputValue: event.target.value});   // Update state with the new input value 
     };


    render() {
        return (
            <div className="mt-5 p-3">
                <label htmlFor='controlledInput'>Enter Text : </label>
                <input
                    id="controlledInput"
                    type="text"
                    className='m-3'
                    value={ this.state.inputValue }         // Controlled value bound to state
                    onChange={ this.handleChange }     // Updates state on input change

                />

                <p>You Typed : { this.state.inputValue }</p>
                
            </div>
        );
    }
}

export default Controlled_component;