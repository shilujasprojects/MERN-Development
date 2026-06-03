"use client";

import { useState } from 'react';

export default function Home() {
  const [ name , setName ] = useState("");

  const handleSubmit = async() =>{
    // preventDefault();

  }
  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <label> Title name 
        <input 
          type='text'
          className='form-control'
          value={name}
          onChange={(e)=>{e.target.value}}
        />
        </label>
        <button className="btn btn-success">Add </button>
      </form>
    </div>
  );
}
