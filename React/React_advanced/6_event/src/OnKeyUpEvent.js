import React, { Component } from 'react';

class OnKeyUpEvent extends Component {

    handleKeyUp = (event) => {
        console.log(`Key released : ${event.key}`);
    };


    render() {
        return (
            <div className ="mt-5 p-5">
                <input 
                    type ="text"
                    placeholder = "Release a key ....."
                    onKeyUp = {this.handleKeyUp}
                />
            </div>
        );
    }
}

export default OnKeyUpEvent;