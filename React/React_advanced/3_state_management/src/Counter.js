import React, { Component } from 'react';

class Counter extends Component {

    constructor (props){
        super(props);
        
        // Adding a state
        this.state = {
            count : 0
        };
    }


    render() {
        return (
            <div className='mt-5 p-5'>
                <h2>Count : {this.state.count}</h2>
            </div>
        );
    }
}

export default Counter;