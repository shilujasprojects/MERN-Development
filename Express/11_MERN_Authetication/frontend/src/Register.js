import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
const Register = () => {

    const [ name , setName ] = useState("");        //These store form input values
    const [ email , setEmail ] = useState("");
    const [ password , setPassword ] = useState("");

    const navigate = useNavigate();  // React hook

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/register", {name,email,password});  //Sends data to backend
            alert(res.data.message);  // Shows message
            navigate("/");    //Redirects to login page
        }
        catch(err){
            console.error(err.response.data);
        }
    };
  return (
    <div className='form-container'>
        <h2> Register</h2>
        <form onSubmit = {handleSubmit} >
            <input type = "text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)}  required/>
            <input type = "email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type = "password" placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type = "submit" >Register</button>
            <Link to ='/'>Back to Login</Link>

        </form>
      
    </div>
  )
}

export default Register
