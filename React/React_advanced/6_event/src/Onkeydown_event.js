import React, { Component } from 'react';

class Onkeydown_event extends Component {

    handleKeyDown = (event) => {
        console.log (`Key Pressed : ${event.key}`);
    }
    
    render() {
        return (
            <div className ="mt-5 p-5">
                <input 
                    type = "text"
                    placeholder ="Type Something ...."
                    onKeyDown = {this.handleKeyDown}
                />
            </div>
        );
    }
}

export default Onkeydown_event;