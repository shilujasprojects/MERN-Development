import React, { Component } from 'react';

class Uncontrolled_component extends Component {

    constructor(props){
        super(props);
        // Create a ref for the input element

        this.inputRef = React.createRef();

    }

    handleSubmit = (event) =>{
        event.preventDefault();         // Already entered datas cleared akkathirikkan vendiii use cheyyunna inbuilt function
        // for example : when 4 fieldsil 2 fields enter akkiyilla so validations error kannichu when submitting the form aa timil already entered akkiyaa datas avide thenne vennam without clearing them out

        // Access the input value using the ref
        alert(`Input value : ${this.inputRef.current.value}`);
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit} className='mt-5 p-5'>
                <label>
                    Name : 
                    <input type="text" className="m-3" ref={this.inputRef} />
                </label>
                <button type="submit" className='btn btn-primary'>Submit</button>
            </form>
        );
    }
}

export default Uncontrolled_component;