import React, { Component } from 'react';

class Child extends Component {
    render() {
        return (
            <div className='mt-5'>
                <h2>User : {this.props.username}</h2>
                <h2>Age : {this.props.age} </h2>
            </div>
        );
    }
}

export default Child;