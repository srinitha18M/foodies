
import React from 'react';

// Import Aboutus.css file to apply styles to the About page
import './Aboutus.css';

// Aboutus component displays information about the FOODIE restaurant
function Aboutus() {
  return (
    <div className="about-container">

      {/* HERO SECTION - Displays the main heading and introduction */}

      <section className="about-hero">

        {/* Displays the welcome message */}
        <p className="about-tag">✦ WELCOME TO FOODIE ✦</p>

        {/* Main heading of the About page */}
        {/* span is used to style FOODIE separately */}
        <h1>
          About <span>FOODIE</span>
        </h1>

        {/* Displays a decorative horizontal line */}
        <div className="about-line"></div>

        {/* Displays a short introduction about the restaurant */}
        <p className="about-intro">
          Where Every Bite Tells A Story!
        </p>

        {/* Displays a description about FOODIE and its purpose */}
        <p className="about-description">
          Welcome to FOODIE, your perfect destination for delicious food
          and unforgettable dining experiences. We believe that great food
          brings people together and creates beautiful memories.
        </p>

      </section>

      {/* OUR STORY SECTION - Displays the restaurant story and image */}

      <section className="about-story">

        {/* Displays the restaurant image */}
        <div className="story-image">
          <img
            // src contains the image URL
            src="https://thumbs.dreamstime.com/b/elegant-black-gold-restaurant-chandelier-luxurious-restaurant-adorned-black-gold-decor-featuring-stunning-318536236.jpg?w=992"

            // alt gives a text description of the image
            alt="FOODIE restaurant"
          />
        </div>

        {/* Displays the restaurant story details */}
        <div className="story-content">

          {/* Small heading for the story section */}
          <p className="about-small-title">OUR STORY</p>

          {/* Heading about the restaurant's passion for food */}
          <h2>
            A Passion For <span>Great Food</span>
          </h2>

          {/* First paragraph explains why FOODIE was created */}
          <p>
            FOODIE was created with a passion for serving delicious,
            fresh and quality food. Our goal is to bring people together
            through amazing flavours and wonderful dining experiences.
          </p>

          {/* Second paragraph explains the different food options */}
          <p>
            From spicy vegetarian dishes to delicious non-vegetarian
            meals and delightful desserts, we offer something special
            for every food lover.
          </p>

        </div>

      </section>

      {/* MISSION AND VISION SECTION - Displays the restaurant's values */}

      <section className="about-values">

        {/* FIRST CARD - OUR MISSION */}
        <div className="value-card">

          {/* Displays a symbol as an icon */}
          <div className="value-icon">♛</div>

          {/* Mission heading */}
          <h2>Our Mission</h2>

          {/* Displays a decorative line */}
          <div className="value-line"></div>

          {/* Explains the main goal of the restaurant */}
          <p>
            To serve delicious, hygienic and high-quality food
            while providing every customer with a memorable
            dining experience.
          </p>
        </div>

        {/* SECOND CARD - OUR VISION */}
        <div className="value-card">

          {/* Displays a symbol as an icon */}
          <div className="value-icon">✦</div>

          {/* Vision heading */}
          <h2>Our Vision</h2>

          {/* Displays a decorative line */}
          <div className="value-line"></div>

          {/* Explains the future goal of the restaurant */}
          <p>
            To become a favourite destination for food lovers
            by combining exceptional taste, quality ingredients
            and outstanding service.
          </p>
        </div>

        {/* THIRD CARD - OUR PROMISE */}
        <div className="value-card">

          {/* Displays a heart symbol as an icon */}
          <div className="value-icon">♡</div>

          {/* Promise heading */}
          <h2>Our Promise</h2>

          {/* Displays a decorative line */}
          <div className="value-line"></div>

          {/* Explains the promise made to customers */}
          <p>
            Every dish is prepared with care, passion and attention
            to quality, bringing happiness to every customer.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US SECTION - Displays the special features of FOODIE */}

      <section className="about-choose">

        {/* Small heading for this section */}
        <p className="about-small-title">THE FOODIE EXPERIENCE</p>

        {/* Main heading explaining why customers should choose FOODIE */}
        <h2>Why Choose <span>FOODIE?</span></h2>

        {/* Grid container to display all special features */}
        <div className="choose-grid">

          {/* FIRST FEATURE - QUALITY INGREDIENTS */}
          <div className="choose-item">

            {/* Displays an icon */}
            <span>✦</span>

            {/* Feature heading */}
            <h3>Quality Ingredients</h3>

            {/* Short description about fresh ingredients */}
            <p>Fresh ingredients for delicious meals.</p>
          </div>

          {/* SECOND FEATURE - PREMIUM TASTE */}
          <div className="choose-item">

            {/* Displays an icon */}
            <span>♛</span>

            {/* Feature heading */}
            <h3>Premium Taste</h3>

            {/* Short description about food taste */}
            <p>Rich flavours and unforgettable dishes.</p>
          </div>

          {/* THIRD FEATURE - MADE WITH LOVE */}
          <div className="choose-item">

            {/* Displays a heart icon */}
            <span>♡</span>

            {/* Feature heading */}
            <h3>Made With Love</h3>

            {/* Short description about food preparation */}
            <p>Every dish is prepared with passion.</p>
          </div>

          {/* FOURTH FEATURE - CUSTOMER SATISFACTION */}
          <div className="choose-item">

            {/* Displays a star icon */}
            <span>★</span>

            {/* Feature heading */}
            <h3>Customer Satisfaction</h3>

            {/* Short description about customer happiness */}
            <p>Your happiness is our priority.</p>
          </div>

        </div>

      </section>

      {/* FOOTER SECTION - Displays restaurant name and copyright details */}

      <footer className="about-footer">

        {/* Displays the restaurant name */}
        <h2>✦ FOODIE ✦</h2>

        {/* Displays the restaurant tagline */}
        <p>Good Food. Great Taste. Beautiful Memories.</p>

        {/* Displays copyright information */}
        <span>© 2026 FOODIE. All Rights Reserved.</span>

      </footer>

    </div>
  );
}

// Export Aboutus component to use it in other files
export default Aboutus;
