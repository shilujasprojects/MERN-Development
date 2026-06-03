import React, { Component } from 'react';

class Onchange_event extends Component {

    constructor (props){
        super(props);
        this.state = {
            inputValue : ""
        };

    }

    handleChange = (event) =>{
        this.setState ({
            inputValue : event.target.value
        });
    };

    render() {
        return (
            <div className ="mt-5 p-5">
                <input 
                type="text"
                value ={this.state.inputValue}
                onChange = {this.handleChange}
                />

                <p className="mt-3">Input Value : {this.state.inputValue}</p>
            </div>
        );
    }
}

export default Onchange_event;