import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const EditTask = () => {

    const { id } = useParams();
    const [ title, setTitle ] = useState("");
    const [ description, setDescription ] = useState("");
    const [ image, setImage ] = useState(null);
    const [ currentImage, setCurrentImage ] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchTask = async () => {         // Function to fetch a single task from API
            try {
                const res = await axios.get(`http://localhost:8000/tasks/${id}`);    // Send GET request to backend with task ID
                setTitle(res.data.title);       // Set title state from response
                setDescription(res.data.description);
                setCurrentImage(res.data.image);    //  Store existing image path

            } catch (err) {
                console.error(err);         
            }
        };

        fetchTask();        // Call function when component loads

    }, [id]);       // Run useEffect whenever the id changes or loads

    const handleSubmit = async (e) => {
        e.preventDefault();          // Prevent page reload when form is submitted

        const formData = new FormData();        // Create FormData object to send text + file
        formData.append("title", title);        // Add title to form data
        formData.append("description", description);
        if (image) formData.append("image", image);          // Add image only if a new one is selected

        try {
            await axios.put(`http://localhost:8000/tasks/${id}`, formData, {
                headers : {"Content-Type" : "multipart/form-data"},              // Required for sending files
            });
            navigate("/");        // Redirect to home page after successful update
        } catch (err){
            console.error(err);        // Log error if update fails

        }   
    };

  return (
    <div>
        <h2>Edit Task</h2>
        <form onSubmit={handleSubmit}>
            Title : <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} required /><br /><br />
            Description : <input type='text' value={description} onChange={(e) => setDescription(e.target.value)} required /><br /><br />
            Current image : { currentImage && <img src={`http://localhost:8000${currentImage}`} alt="Task" width="100" /> }<br /><br />
            Upload new image : <input  type='file' onChange={(e) => setImage(e.target.files[0])} /><br /><br />
                <button type='submit'> Update Task</button>
        </form>
    </div>
  );
};

export default EditTask
