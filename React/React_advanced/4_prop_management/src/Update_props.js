import React, { Component } from 'react';
import Child_Update from './Child_Update';

class Update_props extends Component {

    constructor (props){
        super(props);

        this.state = {
            message : "Hello from Parent!"
        };
    }

    updateMessage = () => {
        this.setState ({
            message : "Message updated from Child !"
        });
    };

    render() {
        return (
            <div className='mt-5 p-5'>
                <h2>Parent : {this.state.message} </h2>

                {/* Passing props and function */}
                <Child_Update msg={this.state.message} changeMsg={this.updateMessage} />
            </div>
        );
    }
}

export default Update_props;