// AddTask.js

import React, { useState } from 'react';
import { TaskActions } from './Actions';

const AddTask = () => {

    const [ task,setTask ] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(task.trim()) {
            TaskActions.addTask(task)
        }
    }
  return (
    <form  onSubmit={handleSubmit}>
        <input 
            type='text'
            value={task}
            onChange={(e) => setTask(e.target.value)}
            palceholder = 'Enter a task'
        />

        <button type = 'submit'>Add Task</button>

    </form>
  )
}

export default AddTask
