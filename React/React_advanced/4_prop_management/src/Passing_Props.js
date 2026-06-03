import React, { Component } from 'react';
import Child from './Child';

class Passing_Props extends Component {
    render() {
        return (
            <div className='mt-5 p-5'>
                <h2>Parent Component</h2>

                {/* Passing Props */}

                <Child username = "Aswathi" age= {25} />
            </div>
        );
    }
}

export default Passing_Props;