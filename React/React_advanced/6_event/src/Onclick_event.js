import React, { Component } from 'react';

class Onclick_event extends Component {

    // Define a state to track the number of clicks

    constructor (props){
        super(props);
        this.state = {
            clickCount : 0,
        };
    }

    // Define the event handler method

    handleClick = () => {
        this.setState((prevState) => ({
             clickCount : prevState.clickCount + 1
        }));

    };

    
    render() {
        return (
            <div className ="mt-5 p-5">
                <button onClick = {this.handleClick}  className="btn btn-primary">
                    Click Me!
                </button>
                <p className="mt-3">Button Clicked : {this.state.clickCount} times</p>
            </div>
        );
    }
}

export default Onclick_event;