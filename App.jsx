import React from "react";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import Favorites from "./Pages/Favorites";
import NavBar from "./components/NavBar";
import "./css/index.css";
import "./css/App.css";

const App = () => {
  return (
    <div>
      <NavBar />
      <main className="main-contents">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
