import React from 'react';
import './HeroSection.css'; 

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Taste the Sweetness of Life!</h1>
        <p>Indulge in our delightful range of handcrafted ice creams made with love.</p>
        <button className="cta-button">Explore Flavors</button>
      </div>
    </section>
  );
}

export default HeroSection;