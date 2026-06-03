import React, { Component } from 'react';

class Form_Example extends Component {

    constructor (props){
        super(props);

        this.state = {
            username : "",
            password  : "",
        };
    }

    handleChange = (event) => {
        this.setState ({
            [event.target.name] : event.target.value
        });
    };

    render() {
        return (
            <div className='mt-5 p-3'>
                
                    <input
                        type='text'
                        className='fom-control'
                        name='username'
                        onChange ={this.handleChange}
                        placeholder='Enter Username'
                    /><br/><br/>

                    <input
                        type='password'
                        className='fom-control'
                        name='password'
                        onChange ={this.handleChange}
                        placeholder='Enter Password'
                    />

                


               
                <br/>

                <h3 className='mt-5'>Username : {this.state.username}</h3>
                <h3>Password : {this.state.password}</h3>
            </div>
        );
    }
}

export default Form_Example;