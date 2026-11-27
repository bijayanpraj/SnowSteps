import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ReadAllShoe from "./shoe/ReadAllShoe";
import ReadSingleShoe from "./shoe/ReadSingleShoe";
import CreateShoe from "./shoe/CreateShoe";
import UpdateShoe from "./shoe/UpdateShoe";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/shoe" element={<ReadAllShoe />}></Route>
        <Route path="/shoe/create" element={<CreateShoe />}></Route>
        <Route path="/shoe/update/:id" element={<UpdateShoe />}></Route>
        <Route path="/shoe/:id" element={<ReadSingleShoe />}></Route>
      </Routes>
      <footer className="footer">
        <p>Snowstep. Premium shoes, kept simple.</p>
      </footer>
    </div>
  );
};

export default App;
