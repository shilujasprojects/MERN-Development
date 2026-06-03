import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {

  const [ posts, setPosts ] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then (response => response.json())
    .then(posts => setPosts(posts))
  },[])
  
  return (
    <div className="App">
      <h1>Fetch Fake API Data</h1>

      {posts.map((post) =>
        <div key = {post.id}>
          {/* <h4>{post.id}</h4> */}
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default App;
