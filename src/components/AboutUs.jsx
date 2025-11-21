import React from 'react';
import './AboutUs.css';
import icecreamMaking from "./assets/icecreamHeroImg.jpeg"

function AboutUs() {
  return (
    <section id="about" className="about-us-section">
      <div className="about-content">
        <h2>Our Story</h2>
        <p>
          At Delicious Ice Cream, we believe in crafting happiness, one scoop at a time. 
          Founded with a passion for exquisite flavors and quality ingredients, 
          we've been serving joy to our community for over a decade.
        </p>
        <p>
          Every batch of our ice cream is made fresh daily, using only the finest 
          milk, cream, and natural flavors. Come and experience the difference!
        </p>
      </div>
      <div className="about-image">
        <img src={icecreamMaking} alt="Ice Cream Making" />
      </div>
    </section>
  );
}

export default AboutUs;