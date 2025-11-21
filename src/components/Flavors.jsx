import React from "react";
import "./Flavors.css";
import icecream1 from "./assets/icecream3.jpeg";
import icecream2 from "./assets/icecream4.jpeg";
import icecream3 from "./assets/icecream-two.jpeg";
import icecream4 from "./assets/icecream-one.jpg";

function Flavors() {
  return (
    <section id="flavors" className="flavors-section">
      <h2> Our Delicious Flavors</h2>

      <div className="flavor-grid">
        {/* card 1  */}
        <div className="flavor-card">
          <img src={icecream1} alt="" />

          <h3>Vanilla Bean Dream</h3>
          <p>The timeless classic, smooth and rich with real vanilla beans.</p>
          <span className="price">$3.50</span>
        </div>

        {/* card 2 */}
        <div className="flavor-card">
          <img src={icecream2} alt="" />
          <h3>Decadent Chocolate Fudge</h3>
          <p>
            A deep, rich chocolate base swirled with gooey fudge. Chocolate
            lovers' paradise!
          </p>
          <span className="price">$4.00</span>
        </div>

        {/* card 3  */}
        <div className="flavor-card">
          <img src={icecream3} alt="" />
          <h3>Strawberry Summer Swirl</h3>
          <p>Fresh summer strawberries blended into a creamy, tangy delight.</p>
          <span className="price">$3.75</span>
        </div>

        {/* card 3  */}
        <div className="flavor-card">
          <img src={icecream4} alt="" />
          <h3>Mint Chocolate Chip Chill</h3>
          <p>Refreshing mint paired with generous chunks of dark chocolate.</p>
          <span className="price">$4.25</span>
        </div>
      </div>

      <button className="view-more-button">View All Flavors</button>
    </section>
  );
}

export default Flavors;
