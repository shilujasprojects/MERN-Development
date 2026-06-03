import React, { useState } from 'react';
import axios from 'axios';
import { Link, Navigate } from 'react-router-dom';
import Register from './Register';


function Login({ setToken, setRole }){     // setToken , setRole parameter came from Login Component in App.js file

    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");

    const login = async () => {
        const res = await axios.post("http://localhost:5000/login", {  // form data response value axios-post method use cheyyth kond resil eduth vekkum
            email,
            password
        });

        localStorage.setItem("token", res.data.token); // resonse(res) datayil ninne token eduth vekkum and set them as "token" and store it in localStorage
        localStorage.setItem("role", res.data.role); // response(res) datayil ninne role eduth vekkum and set them as "role" and store it in localStorage

        setToken(res.data.token); // response(res) datayil ninne edutha token setTokenilekk eduth vekkum
        setRole(res.data.role);  // response(res) datayil ninne eduthaa role setRolelekk eduth vekkum

    };

    return (
        <div>
            <h2>Login</h2>
            <input type="email" placeholder="Enter your Email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Enter your password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn btn-secondary" onClick={login}>Login</button>  {/* Goes to Login function */}
            <button className='btn btn-primary'>
                <Link to='/register'>Register</Link>
            </button>

        </div>
    );
}

export default Login;