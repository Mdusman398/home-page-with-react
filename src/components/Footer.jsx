import React from 'react';
import './Footer.css'; 

function Footer() {
  return (
    <footer className="main-footer">
      <p>&copy; 2023 Delicious Ice Cream. All rights reserved.</p>
      <div className="social-links">
        <a href="#facebook">Facebook</a> | 
        <a href="#instagram">Instagram</a> | 
        <a href="#twitter">Twitter</a>
      </div>
    </footer>
  );
}

export default Footer;