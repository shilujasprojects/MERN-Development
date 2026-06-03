import React from 'react'
import {ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Toast() {
    const notify = () => toast.success('This is a success toast!', {
        position : "top-right",
        autoClose : 3000,   // 3000 Milliseconds - 3 seconds
        hideProgressBar : false,
        closeOnClick : true,
        pauseOnHover : true,
        draggable : true,
        progress : undefined
    });

    const error = () => toast.error('This is a error toast!',{
        position : "top-right",
        autoClose : 3000,       // 3000 Milliseconds - 3 seconds
        hideProgressBar : false,
        closeOnClick : true,
        pauseOnHover : true,
        draggable : true,
        progress : undefined

    });

    const info = () => toast.info('This is a informative toast!',{
        position : "top-right",
        autoClose : 3000,       // 3000 Milliseconds - 3 seconds
        hideProgressBar : false,
        closeOnClick : true,
        pauseOnHover : true,
        draggable : true,
        progress : undefined

    });

    const warning = () => toast.warn('This is a warning toast!',{
        position : "top-right",
        autoClose : 3000,       // 3000 Milliseconds - 3 seconds
        hideProgressBar : false,
        closeOnClick : true,
        pauseOnHover : true,
        draggable : true,
        progress : undefined

    });


  return (
    <div className='m-2'>
      <h1>React Toastify Example</h1>
      <button onClick={notify} className='btn btn-primary m-2'>Show Toast</button>
      <button onClick={error} className='btn btn-danger m-2'>Error Toast</button>
      <button onClick={info} className='btn btn-info text-white m-2'>Info Toast</button>
      <button onClick={warning} className='btn btn-warning text-white m-2'>Warning Toast</button>

     {/* Place this once in your app (eg., root component) */}

      <ToastContainer />
    </div>
  )
}
