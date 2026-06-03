import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from './Login';
import Dashboard from './Dashboard';
import Admin from './Admin';
import Register from "./Register";

function App() {

  const [ token, setToken ] = useState(localStorage.getItem("token"));  
  const [ role, setRole ] = useState(localStorage.getItem("role"));

  // =============== Prevent Back Button After LogOut =================

  useEffect(() => {   // used to prevent back button in the browser logout ayyathin shesham(logout ayyal pinne thirich kerran pattathe irikkan vendii)
    window.history.pushState(null, "", window.location.href);  // window.location.href - used for navigation purpose in 
    window.onpopstate = () =>{
      window.history.pushState(null, "", window.location.href);
    };
  }, []);

  return (
    <BrowserRouter>
        <Routes>
        
        <Route
          path="/"
          element={
            token ? (        // at first check token undoo enn undekil only then checks role=== admin condition
              role === "admin" ? <Navigate to="/admin" /> : <Navigate to="/dashboard" /> // if token is there and role=admin then move to admin page otherwise move to dashboard page
            ) : (
              <Login setToken={setToken} setRole={setRole} /> // token illenkil move to LOgin component(ie; LOgin page)
            )
          }        
        
        />

        <Route 
          path="/dashboard"
          element={ token ? <Dashboard /> : <Navigate to="/" /> }  // evide token undekil move to dashboard page otherwise move to '/' page
        />

        <Route 
          path="/admin"
          element={ token && role==="admin" ? <Admin /> : <Navigate to="/" />}  // evide token undekil then check role= admin anno enn if that 2 condition is true then move to admin page or move to '/' page
        />

        <Route 
          path="/register"
          element={<Register />}
        />
        
        </Routes>

    </BrowserRouter>
    
  );
}

export default App;
