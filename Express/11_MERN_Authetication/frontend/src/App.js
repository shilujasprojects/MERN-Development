
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './Register';
import Login from './Login';
import { useEffect, useState } from 'react';
import Dashboard from './Dashboard';


function App() {
  const [ user, setUser ] = useState(null);
  const [ loading, setLoading ] = useState(true);

  // Check token on page refresh
  useEffect(() => {
    const token = localStorage.getItem("token");

    if(!token) {
      setLoading(false);
      return;
    }

    fetch("http://localhost:5000/auth/user", {
      headers : {
        Authorization : `Bearer ${token}`,
      },
    })
    .then((res) => res.json())
    .then((data) => {
      if(data?._id){
        setUser(data);
      } else {
        localStorage.removeItem("token");
      }
    })
    .catch(() => {
      localStorage.removeItem("token");
    })
    .finally(() => setLoading(false));
  },[]);

  if(loading){
    return <p>Loading .....</p>
  }

  return (
    <>
        <Router>
          <Routes>

            {/* Login */}

            <Route path='/' element={user ? ( <Navigate to ='/dashboard' />) : ( <Login setUser={setUser} />)}/>

            {/* Login Route */}

            <Route  path='/login' element ={ user ? ( <Navigate to ='/dashboard' />) : ( <Login setUser={setUser} />) } />

            {/* Register */}
            <Route path='/register' element={<Register />} />

            {/* Protected DAshboard */}
            <Route path ="/dashboard" element={ user ? ( <Dashboard user={user} setUser={setUser} />) : ( <Navigate to ='/login' /> )} />
          </Routes>
        </Router>
    </>
  );
}

export default App;
