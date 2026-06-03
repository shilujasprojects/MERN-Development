"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
type Employee = {
  _id: string;
  name: string;
  email: string;
  position: string;
};

type FormType = {
  name: string;
  email: string;
  position: string;
};
  const router = useRouter();
  const API = "http://localhost:5000/api/employees";

  const [employees, setEmployees] = useState<Employee[]>([]);

const [form, setForm] = useState<FormType>({
  name: "",
  email: "",
  position: "",
});

const [search, setSearch] = useState("");

const [editId, setEditId] = useState<string | null>(null);

  // READ
  const fetchEmployees = async () => {
    const res = await axios.get(API);
    setEmployees(res.data);
  };

const handleLogout = () => {
  localStorage.removeItem("token"); // remove token
  router.push("/login"); // redirect
};

//   useEffect(() => {

    
//   const load = async () => {
//     await fetchEmployees();
//   };
//   load();
// }, []);


useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login";
  } else {
    const load = async () => {
    await fetchEmployees();
  };
  load();
  }
}, []);


  // CREATE / UPDATE
  const handleSubmit = async () => {
    const mailformat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     // validation
  if (!form.name || !form.email || !form.position) {
    alert("All fields are required");
    return;
  }
  
  //if (!form.email.includes("@gmail.com"))
  if (!form.email.match(mailformat)) {
    alert("Enter valid email");
    return;
  }

  try {
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", email: "", position: "" });
    fetchEmployees();
  } catch (err) {
    console.log(err);
    alert("Something went wrong");
  }


    // if (editId) {
    //   await axios.put(`${API}/${editId}`, form);
    //   setEditId(null);
    // } else {
    //   await axios.post(API, form);
    // }

    // setForm({ name: "", email: "", position: "" });
    // fetchEmployees();


  };

  // DELETE
  const deleteEmployee = async (id: string) => {
  await axios.delete(`${API}/${id}`);
  fetchEmployees();
};

// Edit
const editEmployee = (emp: Employee) => {
  setForm({
    name: emp.name,
    email: emp.email,
    position: emp.position,
  });
  setEditId(emp._id);
};

  return (

    <div className="container">
  <h2>Employee CRUD</h2>
<button onClick={handleLogout}>
  Logout
</button>
  <div className="form">
    <input
  placeholder="Search employee..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
    <input
      placeholder="Name"
      value={form.name}
      onChange={(e) =>
        setForm({ ...form, name: e.target.value })
      }
    />

    <input
      placeholder="Email"
      value={form.email}
      onChange={(e) =>
        setForm({ ...form, email: e.target.value })
      }
    />

    <input
      placeholder="Position"
      value={form.position}
      onChange={(e) =>
        setForm({ ...form, position: e.target.value })
      }
    />

    <button onClick={handleSubmit}>
      {editId ? "Update" : "Add"}
    </button>
  </div>

  <ul className="list">
    {employees
    .filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase()) ||
    emp.position.toLowerCase().includes(search.toLowerCase())
  )
    
    .map((emp) => (
      <li key={emp._id} className="card">
        <div>
          <strong>{emp.name}</strong>
          <p>{emp.email}</p>
          <p>{emp.position}</p>
        </div>

        <div className="actions">
          <button onClick={() => editEmployee(emp)}>
            Edit
          </button>

          <button
            className="delete"
            onClick={() => deleteEmployee(emp._id)}
          >
            Delete
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>


    // <div style={{ padding: "20px" }}>
    //   <h2>Employee CRUD</h2>

    //   <input
    //     placeholder="Name"
    //     value={form.name}
    //     onChange={(e) =>
    //       setForm({ ...form, name: e.target.value })
    //     }
    //   />

    //   <input
    //     placeholder="Email"
    //     value={form.email}
    //     onChange={(e) =>
    //       setForm({ ...form, email: e.target.value })
    //     }
    //   />

    //   <input
    //     placeholder="Position"
    //     value={form.position}
    //     onChange={(e) =>
    //       setForm({ ...form, position: e.target.value })
    //     }
    //   />

    //   <button onClick={handleSubmit}>
    //     {editId ? "Update" : "Add"}
    //   </button>

    //   <hr />

    //   <ul>
    //     {employees.map((emp) => (
    //       <li key={emp._id}>
    //         {emp.name} | {emp.email} | {emp.position}

    //         <button onClick={() => editEmployee(emp)}>
    //           Edit
    //         </button>

    //         <button onClick={() => deleteEmployee(emp._id)}>
    //           Delete
    //         </button>
    //       </li>
    //     ))}
    //   </ul>
    // </div>
  );
}