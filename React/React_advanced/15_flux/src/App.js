import logo from './logo.svg';
import './App.css';
import AddTask from './AddTask';
import TaskList from './TaskList';

function App() {
  return (
    <div className="App">
     <h1>Task Manager</h1>
     {/* <AddTask /> */}

     <TaskList />
    
    </div>
  );
}

export default App;
