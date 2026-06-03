import { useSelector, useDispatch } from 'react-redux';
import './App.css';
import React from 'react';
import { actions } from './store/index';


function App() {

  const counter = useSelector((state) => state.count);
  const dispatch = useDispatch();

  const increment = () => {
    dispatch(actions.increment());
  };

  const decrement = () => {
    dispatch(actions.decrement());
  };

  const addBy = () => {
    dispatch(actions.addBy(10));
  };


  return (
    <div className='App mt-5'>
      <h1>Counter App</h1>
      <h2>{counter}</h2>
      <button onClick={increment} className='btn btn-success m-2'>Increment</button>
      <button onClick={decrement} className='btn btn-secondary m-2'>Decrement</button>
      <button onClick={addBy} className='btn btn-info text-white m-2'>Add by 10</button>

    </div>
  );
}

export default App;
