
import './App.css';
import { useSelector,useDispatch } from 'react-redux'

function App() {

  const counter = useSelector((state) => state.count);    // state = Redux store-il ulla full data object

// (state) => state.count
// Means:
      // “Redux store full state tharuka,
      // athil ninn count mathram enikku venam”
  
  // Redux store-il ulla data React component-il read cheyyan aanu useSelector use cheyyunnath. 
  // useSelector = “store-il ninn ee value enikku venam” ennu parayunna hook.
 
  const dispatch = useDispatch();     
  //Redux store-ilekku actions send cheyyan aanu useDispatch() use cheyyunnath. 
  // Ith Redux store-ile dispatch function return cheyyum

  const increment = () =>{
    dispatch({type : 'INC'});
  };

  const decrement = () =>{
    dispatch({type : 'DEC'});
  };

  const addBy = () =>{
    dispatch({type : 'ADD', payload : 10});
  };


  return (
    <div className="App">
      <h1>Counter App</h1>
      <h2>{counter}</h2>
      <button onClick={increment} className='btn btn-primary m-3'>Increment</button>
      <button onClick={decrement} className='btn btn-secondary m-3'>Decrement</button>
      <button onClick={addBy} className='btn btn-info text-white m-3'>Add By 10</button>
    </div>
  );
}

export default App;
