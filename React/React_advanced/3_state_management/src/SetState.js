import React, { Component } from 'react';

class SetState extends Component {

    constructor (props){
        super(props);

        this.state = {              // State - temporarily store the value
            count : 0
        };    
    }

    incrementCount = () => {
        this.setState ({
            count : this.state.count+1       // SetState always triggers re-render ; used to change the 'state' data value
        });
    };

    render() {
        return (
            <div className="mt-5 p-5">
                <h1>Initial Count : {this.state.count}</h1>
                <button onClick={this.incrementCount} className='btn btn-primary mt-3'>Increment Count</button>
                
            </div>
        );
    }
}

export default SetState;