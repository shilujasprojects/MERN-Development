import "./App.css";
import { Link, Route, Router, Routes } from "react-router-dom";
import AddPost from "./components/AddPost";
import ViewPost from "./components/ViewPost";
import EditPost from './components/EditPost';

function App() {
  return (
    <Router>
      <div>
        {/* Navigation links */}
        <nav>
          <Link to="/add">Add Post</Link> <Link to="/view">View Post</Link>
        </nav>
        <hr />

        {/* Routes */}

        <Routes>
          <Route path="/add" element={<AddPost />} />
          <Route path="/view" element={<ViewPost />} />
          <Route path="/edit/:id" element={<EditPost /> } />

          {/* Default Route */}
          <Route path="/" element={<ViewPost />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
