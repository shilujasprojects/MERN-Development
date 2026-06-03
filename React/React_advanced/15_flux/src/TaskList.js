// TaskList.js

import React, { useEffect, useState } from 'react'
import taskStore from './TaskStore';

const TaskList = () => {

    const [ tasks,setTasks ] = useState(taskStore.getTasks());

    useEffect(() => {
        const onChange = () => setTasks(taskStore.getTasks());
        taskStore.on('change',onChange);

        return () => taskStore.removeListener('change', onChange);
    },[]);


  return (
    <ul>
      {tasks.map((task, index) => (
        <li key = {index} >{task}</li>
      ))}
    </ul>
  )
}

export default TaskList;
