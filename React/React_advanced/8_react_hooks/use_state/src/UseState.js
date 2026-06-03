import React from 'react'
import { useState } from 'react';

const UseState = () => {

    const [color, setColor ] = useState("Green");
    const [count, setCount ] = useState(0);

    const changeColor = () =>{
        setColor("Red");
    };

    const increment = () =>{
        setCount(count+1);
    };

    const decrement = () =>{
        setCount(count-1);
    };

  return (
    <div className="mt-5 p-5" >
      <h1 className ="bg-warning text-white">useState Hook in React</h1>
      <h2 className="pt-5">My favourite color is {color} </h2>
      <button className="btn btn-info text-white" onClick={changeColor}>Change color</button>

      <h1 className="pt-5">Counter is {count}</h1>
      <button className="m-2 btn bg-success"onClick={increment}>+</button>
      <button className="m-2  btn bg-danger" onClick={decrement}>-</button>
    </div>
  )
}

export default UseState;
