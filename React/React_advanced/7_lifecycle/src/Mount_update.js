import React, { Component } from 'react';

class Mount_update extends Component {

    constructor (){
        super();
        console.log("Constructor triggered...");
        this.state = {
            count : 0,
        };
    }

    componentWillMount(){
        console.log("Component will mount");
    }

    componentWillUpdate(){
        console.log("Component will update");
    }

    increment = () => {
        this.setState ((prev,prop) => ({
            count : prev.count + 1
        }));
    }


    render() {
        console.log("Input render method");

        return (
            <div>
                <button onClick={this.increment}>Increment</button>
                <p>You have clicked {this.state.count}</p>
            </div>
        )
    }

    componentDidUpdate(){
        console.log("Component did update");
    }

    componentDidMount(){
        console.log("Component did mount")
    }

    shouldComponentUpdate(){
        return true;
    }

    componentWillUnmount(){
        
    }
}

export default Mount_update;