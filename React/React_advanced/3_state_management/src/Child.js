import React, { Component } from 'react';

class Child extends Component {
    render() {
        return (
            <div>
                <button onClick={this.props.onChangeName} className='btn btn-primary mt-4'>Change Parent Name to Child </button>
                
                {/* here : onChangeName is the key name fromm the parent component file , when using key name it should be same for parent and child component file */}

            </div>
        );
    }
}

export default Child;