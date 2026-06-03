import React, { useContext } from 'react'
import { userContext } from './Context'

function Components3() {
    const {counter2,setCounter2,arr} = useContext (userContext)

  return (
    <div className='m-3'>
      <h1>Counter value : {counter2} </h1>
      <button onClick={() => setCounter2((counter) => counter +1 )} className='btn btn-warning text-secondary m-3'>Click Counter {counter2} </button>
      <h2 className='text-danger m-3'>
            {arr}
      </h2>
    </div>
  )
}

export default Components3
