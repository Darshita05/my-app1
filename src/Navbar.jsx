import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <Link to="/">About</Link>
      <br />

      <Link to="/contact/darshita">Darshita</Link>
      <br />

      <Link to="/contact/riya">Riya</Link>
      <br />
    </>
  );
};

export default Navbar;