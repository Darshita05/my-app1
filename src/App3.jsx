import React from "react";
import About from "./About";
import Contact from "./Contact";
import Error from "./Error";
import Navbar from "./Navbar";
import { Routes, Route } from "react-router-dom";

const App3 = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/contact/:name" element={<Contact />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default App3;