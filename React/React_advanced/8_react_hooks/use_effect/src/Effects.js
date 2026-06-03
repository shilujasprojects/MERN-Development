import React, { useEffect, useState } from 'react'

const Effects = () => {

    const [ counter,setCounter ] = useState(0);
    const [ counter1,setCounter1] = useState(0);

    useEffect(() => {
        console.log("Side Effect!!!!");
    },[counter])

  return (
    <div className='m-4'>
        <div className='m-3'>
            <h1>Count : {counter}</h1>
            <button onClick={() => setCounter(counter+1)} type='button' className='btn btn-success text-white'>+</button>
        </div>

        <div className='m-3'>
            <h1>Count : {counter1}</h1>
            <button onClick={() => setCounter1(counter1+1)} type='button' className='btn btn-info text-white'>+</button>
        </div>
      
    </div>
  )
}

export default Effects
