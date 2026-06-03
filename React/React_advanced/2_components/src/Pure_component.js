import React, { PureComponent } from 'react';

class Pure_component extends PureComponent {

    constructor (){
        super();
        this.state = {count : 0};
    }

    change = () => {
        this.setState({count : 1});
    }
    render() {
        console.log("render");
        return (
            <div className='mt-5 p-5'>
                <h1>{this.state.count}</h1>
                <button onClick={this.change}>Change</button>
                
            </div>
        );
    }
}

export default Pure_component;