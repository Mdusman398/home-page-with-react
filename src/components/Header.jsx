import React from 'react';
import './Header.css'; 

function Header() {
  return (
    <header className="main-header">
      <nav className="navbar">
        <div className="logo">
          <h1>  Ice Cream</h1>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#flavors">Flavors</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;