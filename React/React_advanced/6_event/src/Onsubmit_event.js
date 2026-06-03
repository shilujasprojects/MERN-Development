import React, { Component } from 'react';

class Onsubmit_event extends Component {

    constructor (props){
        super(props);
        this.state = {
            name : "",
        };
    }

    handleChange = (event) => {
        this.setState ({
            name : event.target.value
        });
    };

    handleSubmit = (event) => {
        event.preventDefault ();        // Prevents thhe default form submission behaviour
        alert (`Form Submitted with name : ${this.state.name}`);
    }
    render() {
        return (
            <form onSubmit  = {this.handleSubmit} className ="mt-5  p-5">
                <label>
                    Name : &nbsp;

                    <input 
                        type = "text"
                        value = {this.state.name}
                        onChange = {this.handleChange}
                    />
                 </label>
                <br/>
                 <button type ="submit" className="mt-4 btn btn-primary">Submit</button>
                
            </form>
        );
    }
}

export default Onsubmit_event;