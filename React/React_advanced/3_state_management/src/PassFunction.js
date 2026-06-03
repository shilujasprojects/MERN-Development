import React, { Component } from 'react';
import Child from './Child';

class PassFunction extends Component {

    constructor (props){
        super(props);

        this.state = {
            name : "Shilu Jas"
        };
    }

    changeName = () =>{
        this.setState({
            name : "Adhil PK"
        });
    };


    render() {
        return (
            <div className='mt-5 p-5'>
                <h2>Parent Name : {this.state.name}</h2>

                 {/* Passing function as a prop */}
                 
                <Child onChangeName = {this.changeName} />    {/* here : onChangeName is the key name to pass the data value from parent to child component */}
                    {/* 'Child' is the child component file name  */}
            </div>
        );
    }
}

export default PassFunction;