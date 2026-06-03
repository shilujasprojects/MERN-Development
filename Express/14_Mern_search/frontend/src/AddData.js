import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddData = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/add", {
        name,
        description,
      });
      alert("Data added successfully!");
      setName("");
      setDescription("");
    } catch (err) {
      console.error("Error adding data:", err);
    }
  };

  return (
    <div>
      <h2>Add Data</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      <button onClick={() => navigate("/search")}>
        Go to Search Page
      </button>
    </div>
  );
};

export default AddData;