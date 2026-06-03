import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = ({ user, setUser }) => {
    const navigate = useNavigate();

     const handleLogout = () => {
        localStorage.removeItem("token");       // Remove JWT
        setUser(null);                  // Clear react state
        navigate("/login");         // redirect
     };

  return (
    <div>
      <h2>Welcome, { user?.name }</h2>
      <button onClick={handleLogout}>Log Out</button>
    </div>
  )
}

export default Dashboard
