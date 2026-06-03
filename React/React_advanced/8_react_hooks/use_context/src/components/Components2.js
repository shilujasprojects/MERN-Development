import React, { useContext } from 'react'
import { userContext } from './Context'

function Components2() {

    const {counter,setCounter,person} = useContext(userContext)

  return (
    <div className='m-3'>
      <h1>Counter Value : {counter}</h1>
      <button onClick={()=>setCounter((counter) => counter + 1)} className='btn btn-info text-white m-3'>Click Counter {counter} </button>
      <h1 className='text-success m-4'>
        Person Details : {person.name}<br/>
        {person.age}<br/>
        {person.place}<br/><br/>
      </h1>
    </div>
  )
}

export default Components2
