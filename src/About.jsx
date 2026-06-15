import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const clickMe = () => {
    navigate("/contact/darshita");
  };

  return (
    <>
      <h1>Hello, This is About Page</h1>

      <button onClick={clickMe}>
        Click Me
      </button>
    </>
  );
};

export default About;