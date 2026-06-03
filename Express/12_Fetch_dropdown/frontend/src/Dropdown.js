import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Dropdown = () => {
    const [ items, setItems ] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/items")  // Adjust if backend URL changes
        .then((response) => setItems(response.data)) //setItems(response.data) il varunna response.data exactly backend-il ninn res.json(items) ayittu send cheyyunna data aanu.
        // setItems(response.data) → state update cheyyum  // response.data → backend-il ninn vann actual JSON data (items array) ie., response.data === items (from backend)
        .catch((error) => console.error("Error fetching data : ", error));
    }, []);

  return (
    <select>
        <option value="">Select an item</option>
        {items.map((item) => (
            <option key={item._id} value={item.name}>
                {item.name}
            </option>
        ))}
      
    </select>
  );
};

export default Dropdown
