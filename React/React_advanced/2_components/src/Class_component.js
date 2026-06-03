import React, { Component } from 'react';

class Class_component extends Component {

    constructor(props){
        super(props);
        this.state = {             // State is used to store the temporary data value instead of variable; since there is no variable concept in React
            message : "Hello, React Class Component !",
        };
    }
   

    handleClick = () => {      // user-defined function
        this.setState  ({                                   // setState will change 'message' value to new value
            message : "You clicked the button!!!!"
        });
    };

    render() {           // designing part tags are given here 
        return (
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={this.handleClick}>Click Me</button>
            </div>
        );
    }
}

export default Class_component;