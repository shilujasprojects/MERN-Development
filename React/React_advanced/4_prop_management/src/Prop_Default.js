import React, { Component } from 'react';

class Prop_Default extends Component {

    static defaultProps = {
        price : 0,
        name : "Unknown Product"
    };


    render() {
        return (
            <div className='mt-5 p-5'>
                <h3>{this.props.name} - ₹ {this.props.price}.00</h3>
            </div>
        );
    }
}

export default Prop_Default;

{/* <Prop_Default name = "Laptop" price = {45000} /> */}  
// This line is used to call in child from the parent component named 'PropDefault' and here : name and price as a key  and pass the value inside that key to child component file