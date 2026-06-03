import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [title, setTitle] = useState("");             // since single value is addding so we use ("") in useState - useState(initialValue)
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);         // since image initial value set as empty
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();                   // preventDefault is used to avoid clearing the data while refreshing

    const formData = new FormData();  // FormData is a browser API used to send form fields and files to the backend server (Express) using axios or fetch.  
    formData.append("title", title);  // "title" - table field name in the db ; title - variable name. use append() adds data into the FormData object.
    formData.append("description", description);
    if (image) formData.append("image", image);  // If user selected an image, add it to the FormData object

      // "title" → field name sent to the server
      // title → variable value from React state
      // append() adds the data to the FormData object


    try {
      await axios.post("http://localhost:8000/tasks", formData, { // Send the formData to the backend API (http://localhost:8000/tasks) using POST request
        headers: { "Content-Type": "multipart/form-data" },    // multipart/form-data is required when sending files like image  etc..
                // Axios usually sets this automatically when using FormData so usually you don't need to write it manually.
      });

      navigate("/");  // After success response navigate to "/" route path

    } catch (err) {   //  If the request fails, log the error in console (Otherwise show error message)  
      console.error(err);
    }
  };

// Browser il ninn e.target.value and e.target.files[0] use cheythu data edukkunnu.
// Ath FormData object il store cheyyunnu.
// Pinne aa FormData object Axios use cheythu POST request aayi Express API lekku send cheyyum.

  return (
    <div>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>

        {/* Use onChange event method to get the typed or entered data from the form; by using e.target.value data is taken */}

        Title : <input  type="text" value={title} onChange={(e) => setTitle(e.target.value)} required /><br /><br/>
        Description : <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required /><br /><br/>

        {/* By using e.target.files[0] image is taken from the form : here files[0] will always be using in image case as in-built */}

        Image : <input type="file" onChange={(e) => setImage(e.target.files[0])} /><br/><br/>
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
};


export default AddTask;
