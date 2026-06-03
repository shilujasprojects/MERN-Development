import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import Class_component from './Class_component';
import Controlled_component from './Controlled_component';
import Uncontrolled_component from './Uncontrolled_component';
import Pure_component from './Pure_component';
import Functional_Component from './Functional_Component';
import Higher_order_component from './Higher_order_component';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}

    {/* Class Component */}
    {/* <Class_component/> */}

    {/* Controlled Component */}
    {/* <Controlled_component/> */}

    {/* Uncontrolled Component */}
    {/* <Uncontrolled_component/> */}

    {/* Pure Component */}
    {/* <Pure_component/> */}

    {/* Higher order Functionality */}
    <Higher_order_component/>

    {/* Functioanl Component */}
    {/* <Functional_Component/> */}
    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
