import React, { Component } from 'react';

class Child_Update extends Component {
    render() {
        return (
            <div className='mt-4 border border-danger rounded-3 p-3'>
                <h3> Child : {this.props.msg}</h3>
                <button onClick={this.props.changeMsg} className='btn btn-info mt-3'>Update Parent Message</button>
            </div>
        );
    }
}

export default Child_Update;