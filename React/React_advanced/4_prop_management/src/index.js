import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Prop_Default from './Prop_Default';
import Passing_Props from './Passing_Props';
import Update_props from './Update_props';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}

    {/* Prop Default */}
    {/* <Prop_Default /> */}

    {/* Passing Props */}
    {/* <Passing_Props /> */}

    {/* Update Props */}
    <Update_props />

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
