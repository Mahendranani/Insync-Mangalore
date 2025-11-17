import React from "react";
import { useNavigate } from 'react-router-dom';
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  const scrollToSection = (sectionId) => {
    console.log('Attempting to scroll to:', sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      console.log('Element found, scrolling to:', element);
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      console.log('Element not found with ID:', sectionId);
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/logo11.png" alt="Insync Logo" />
      </div>
      <ul className="nav-links">
        <li><a href="#about" onClick={() => scrollToSection('about')}>About<span className="hide-mobile"> us</span></a></li>
        <li><a href="#agenda" onClick={() => scrollToSection('agenda')}>Agenda</a></li>
        <li><a href="#partners" onClick={() => scrollToSection('partners')}>Partners</a></li>
        <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
      </ul>
      <div className="buttons">
        <button className="btn-register" onClick={handleRegisterClick}>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
