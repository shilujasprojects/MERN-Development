import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {          // Function to fetch tasks from backend API
      try {
        const res = await axios.get("http://localhost:8000/tasks");   // Send GET request to server
        setTasks(res.data);     // Store received tasks into React state ; res.data  - contains the tasks returned from the server.
      } catch (err) {
        console.error(err);     // Print error if API call fails
      }
    };

    fetchTasks();       // Call the function when component loads
  }, []);       // Empty dependency array → runs only once when component mounts or loads

  const deleteTask = async (id) => {    // Function to delete a task using its ID
    try {
      await axios.delete(`http://localhost:8000/tasks/${id}`);      // Send DELETE request to backend API
      setTasks(tasks.filter((task) => task._id !== id));   // Update React state by removing the deleted task from the tasks array
    } catch (err) {
      console.error(err);       // Log error if deletion fails
    }
  };

  return (
    <div className="mt-3">
      <h2 className="text-center">Task List</h2>
      <Link to="/add" className="btn btn-secondary m-2">
        Add New Task
      </Link>
      {/* <ul>
            {tasks.map((task) => (
                <li key = {task._id}  className="mt-4">
                    <h3>Title : {task.title}</h3>
                    <p>Description : {task.description}</p>
                    { task.image && <img src={`http://localhost:8000${task.image}`} alt='Task' width ="100" /> }<br /><br />
                    <div>
                        <Link to={`/edit/${task._id}`} className="btn btn-info">Edit</Link> &nbsp;&nbsp;
                    <button className="btn btn-danger" onClick={() => deleteTask(task._id)}>Delete</button>
                    </div>
                </li>
            ))}
        </ul>     */}

      <div className="container">
        <div className="row">
          {tasks.map((task) => (        // Loop through tasks array and render each task    
            <div key={task._id} className="col-md-4 mt-4">   {/* Unique key for React list rendering */}
              <div className="card p-3">
                <h5>Title : {task.title}</h5>        {/* Display task title */}
                <p>Description : {task.description}</p>

                {task.image &&          // Show image only if image exists
                  <img 
                    src={`http://localhost:8000${task.image}`}       // Image URL from Express uploads folder (format is in these manner)
                    alt="Task"
                    className="img-fluid"
                  />
                }

                <div className="mt-3">
                  <Link to={`/edit/${task._id}`} className="btn btn-info">
                    Edit
                  </Link>{" "}
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteTask(task._id)}        // Call deleteTask function with task id
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
