import axios from 'axios';
import React, { useState } from 'react'

const ViewPost = () => {
  const [ posts, setPosts ] = useState([]);
  const [ editId, setEditId ] = useState(null);

  const fetchPosts = async () =>{
    const res = await axios.get('https://localhost:5000/')
  }
  return (
    <div>
      <h3>All Posts</h3>


      
    </div>
  )
}

export default ViewPost
