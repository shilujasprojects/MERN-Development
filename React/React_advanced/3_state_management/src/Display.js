import React, { Component } from 'react';

class Display extends Component {

    render() {
        return (
            <div className='mt-5'>
                <h3>From Child component file : {this.props.text}</h3>         
                {/* here : text is the key name fromm the parent component file , when using key name it should be same for parent and child component file */}
            </div>
        );
    }
}

export default Display;