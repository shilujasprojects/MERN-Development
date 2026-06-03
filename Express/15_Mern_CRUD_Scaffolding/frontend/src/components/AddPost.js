import React, { useState } from 'react'
import axios from 'axios'



const AddPost = () => {

    const [ title, setTitle ] = useState("");
    const [ content, setContent ] = useState("");

    const handleSubmit = async () => {
        await axios.post('https://localhost:5000/api/posts',{
          title,
          content,
        });
        alert('Post added successfully');
        setTitle('');
        setContent('');
       
    };

  return (
    <div className='Container'>
      <form onSubmit={handleSubmit}>
        <input type='text' name='title' value={title} onChange={(e) => setTitle(e.target.value)}/>
        <input type='text' name='content' value={content} onChange={(e) => setContent(e.target.value)} />
        <button type='submit' className='btn btn-success' onClick={handleSubmit}>Submit</button>
      </form>
    </div>
  )
}

export default AddPost
