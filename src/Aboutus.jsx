
import React from 'react';
import './Aboutus.css';

function Aboutus() {
  return (
    <div className="about-container">

      {/* HERO SECTION */}

      <section className="about-hero">

        <p className="about-tag">✦ WELCOME TO FOODIE ✦</p>

        <h1>
          About <span>FOODIE</span>
        </h1>

        <div className="about-line"></div>

        <p className="about-intro">
          Where Every Bite Tells A Story!
        </p>

        <p className="about-description">
          Welcome to FOODIE, your perfect destination for delicious food
          and unforgettable dining experiences. We believe that great food
          brings people together and creates beautiful memories.
        </p>

      </section>

      {/* OUR STORY */}

      <section className="about-story">

        <div className="story-image">
          <img
            src="https://thumbs.dreamstime.com/b/elegant-black-gold-restaurant-chandelier-luxurious-restaurant-adorned-black-gold-decor-featuring-stunning-318536236.jpg?w=992"
            alt="FOODIE restaurant"
          />
        </div>

        <div className="story-content">

          <p className="about-small-title">OUR STORY</p>

          <h2>
            A Passion For <span>Great Food</span>
          </h2>

          <p>
            FOODIE was created with a passion for serving delicious,
            fresh and quality food. Our goal is to bring people together
            through amazing flavours and wonderful dining experiences.
          </p>

          <p>
            From spicy vegetarian dishes to delicious non-vegetarian
            meals and delightful desserts, we offer something special
            for every food lover.
          </p>

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="about-values">

        <div className="value-card">
          <div className="value-icon">♛</div>
          <h2>Our Mission</h2>
          <div className="value-line"></div>
          <p>
            To serve delicious, hygienic and high-quality food
            while providing every customer with a memorable
            dining experience.
          </p>
        </div>

        <div className="value-card">
          <div className="value-icon">✦</div>
          <h2>Our Vision</h2>
          <div className="value-line"></div>
          <p>
            To become a favourite destination for food lovers
            by combining exceptional taste, quality ingredients
            and outstanding service.
          </p>
        </div>

        <div className="value-card">
          <div className="value-icon">♡</div>
          <h2>Our Promise</h2>
          <div className="value-line"></div>
          <p>
            Every dish is prepared with care, passion and attention
            to quality, bringing happiness to every customer.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="about-choose">

        <p className="about-small-title">THE FOODIE EXPERIENCE</p>

        <h2>Why Choose <span>FOODIE?</span></h2>

        <div className="choose-grid">

          <div className="choose-item">
            <span>✦</span>
            <h3>Quality Ingredients</h3>
            <p>Fresh ingredients for delicious meals.</p>
          </div>

          <div className="choose-item">
            <span>♛</span>
            <h3>Premium Taste</h3>
            <p>Rich flavours and unforgettable dishes.</p>
          </div>

          <div className="choose-item">
            <span>♡</span>
            <h3>Made With Love</h3>
            <p>Every dish is prepared with passion.</p>
          </div>

          <div className="choose-item">
            <span>★</span>
            <h3>Customer Satisfaction</h3>
            <p>Your happiness is our priority.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="about-footer">

        <h2>✦ FOODIE ✦</h2>

        <p>Good Food. Great Taste. Beautiful Memories.</p>

        <span>© 2026 FOODIE. All Rights Reserved.</span>

      </footer>

    </div>
  );
}

export default Aboutus;