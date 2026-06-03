"use client";

import Image from "next/image";
import { useState } from 'react';

export default function Home() {

  type Todo = {
    id : number;
    name : string;
  }

  const [ name, setName ] = useState("");
   const [todos, setTodos] = useState<Todo[]>([]);

   const [editId, setEditId ] = useState("");

  const handleSubmit = async( e: React.FormEvent) => {
    e.preventDefault();
    if(!name){
      alert("Title name added successfully ");
    }
  
  }
  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
          <label>
            Title name
            <input  type= 'text' className ='form-control' value={name} onChange={(e) =>  setName(e.target.name)}/> 
            <button className="btn btn-info">Add </button>
            if()
          </label>
          <ul className="list">
  {todos.map((item) => (
  <li className="card" key={item.id}>
    <div>
      <p>{item.name}</p>
    </div>
  </li>
))}
  
</ul>

      </form>


    </div>
  );
}
