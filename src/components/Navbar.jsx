import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <h1>deepdots</h1>
      </div>
      <div className="nav-links">
        
        <Link to="/ourprojects">OurProjects</Link>
        <Link to="/feedbackform">FeedbackForm</Link>
        <Link to="/testimonials">Testimonials</Link>
        {/* Replacing search icon with login button */}
        <Link to="/login" className="login-button">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
