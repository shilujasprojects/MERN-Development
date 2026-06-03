import React, { Component } from 'react';

class OnmouseEnter_event extends Component {

    handleMouseEnter = () => {
        document.write("Mouse entered the box....");
    }
    render() {
        return (
            <div
                className = "mt-5 "
                style = {{
                    width : "200px",
                    height : "100px",
                    backgroundColor : "lightblue",
                    textAlign : "center",
                    lineHeight : "100px",
                }}

                onMouseEnter ={this.handleMouseEnter}
            >
                Hover ME !
            </div>
        );
    }
}

export default OnmouseEnter_event;