import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        Snowstep
      </NavLink>
      <div className="navLinks">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/shoe" end>
          Shop
        </NavLink>
        <NavLink to="/shoe/create">Add a shoe</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
