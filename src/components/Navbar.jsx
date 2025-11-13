import React from "react";
import { useNavigate } from 'react-router-dom';
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/logo11.png" alt="Insync Logo" />
      </div>
      <ul className="nav-links">
        <li><a href="#about">About<span className="hide-mobile"> us</span></a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="buttons">
        <button className="btn-register" onClick={handleRegisterClick}>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
