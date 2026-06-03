import React, { useState } from 'react'
import axios from 'axios'

function Users() {

    const [ data, setData ] = useState([]);

    const fetchusers = async () =>{
        const response =  await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(response.data);
    }
    
  return (
    <><div className='users'style={{textAlign: 'center', marginTop: '20px', fontWeight: 'bold'}}>
        Users List
    </div>
    <div className=''>
       <center> <button onClick={fetchusers} className='btn btn-secondary m-4'>Get Users</button></center>
        {
            data.map(user =>(
                <div key={user.id} className='m-3'>
                    {user.name}
                    <p>{user.email}</p>
                    <p style={{color: "red"}}>{user.address.street}</p>
                </div>
            ))
        }
    </div></>
  )
}

export default Users
