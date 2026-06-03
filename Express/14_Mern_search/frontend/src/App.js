import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddData from "./AddData";
import SearchData from "./SearchData";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AddData />} />
        <Route path="/search" element={<SearchData />} />
      </Routes>
    </Router>
  );
};

export default App;