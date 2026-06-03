import React, { Component } from 'react';
import Display from './Display';

class PassState extends Component {

    constructor (props){
        super (props);

        this.state = {
            message : "Hello from Parent Class!"
        };
    } 

    render() {
        return (
            <div className='mt-5 p-5'>
                <h1>Parent Component</h1>

                 {/* Passing State to Child */}

                <Display text = {this.state.message} />  {/* here : text is the key name to pass the data value from parent to child component */}
                     {/*Display is the child component file name  */}
            </div>
        );
    }
}

export default PassState;