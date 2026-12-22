
import React, { useState } from 'react';

// Import CSS file for styling the Veg page
import './Veg.css';

// Import addToCart action from CartSlice
import { addToCart } from './CartSlice';

// Import useDispatch to send actions to Redux store
import { useDispatch } from 'react-redux';

// Import toast message and ToastContainer
import { toast, ToastContainer } from 'react-toastify';

// Import CSS file for cart styling
import './Cart.css';

// Veg component starts here
function Veg() {

  // Array containing all vegetarian food items
  // Each item has id, name, price and image
  const vegItems = [
    { id: 1, name: 'Paneer Butter Masala', price: 1, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
    { id: 2, name: 'Veg Biryani', price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
    { id: 3, name: 'Masala Dosa', price: 100, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500' },
    { id: 4, name: 'Veg Fried Rice', price: 150, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
    { id: 5, name: 'Palak Paneer', price: 200, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
    { id: 6, name: 'Chole Bhature', price: 140, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
    { id: 7, name: 'Veg Manchurian', price: 160, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500' },
    { id: 8, name: 'Paneer Tikka', price: 190, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' },
    { id: 9, name: 'Aloo Paratha', price: 90, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
    { id: 10, name: 'Veg Noodles', price: 140, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
    { id: 11, name: 'Dal Makhani', price: 180, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
    { id: 12, name: 'Pav Bhaji', price: 120, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
    { id: 13, name: 'Veg Pizza', price: 250, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
    { id: 14, name: 'Veg Burger', price: 130, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500' },
    { id: 15, name: 'Hakka Noodles', price: 160, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
    { id: 16, name: 'Malai Kofta', price: 210, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
    { id: 17, name: 'Idli Sambar', price: 80, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
    { id: 18, name: 'Veg Pulao', price: 150, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500' },
    { id: 19, name: 'Mushroom Masala', price: 190, image: 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?w=500' },
    { id: 20, name: 'Spring Rolls', price: 120, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500' }
  ];

  // useDispatch is used to send actions to Redux store
  let dispatch = useDispatch();

  return (
    // Main container for the Veg page
    <div className="veg-container">

      {/* Display success notification when food is added to cart */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Header section starts here */}
      <header className="veg-header">

        {/* Display vegetarian collection heading */}
        <p>PREMIUM VEGETARIAN COLLECTION</p>

        {/* Decorative gold line */}
        <div className="gold-line"></div>

        {/* Display subtitle */}
        <p className="subtitle">
          Fresh Ingredients • Authentic Flavours • Royal Taste
        </p>
      </header>
      {/* Header section ends here */}

      {/* Display all vegetarian food items */}
      <div className="veg-grid">

        {/* map() is used to display each food item from the array */}
        {vegItems.map(item => (

          // Create one food card for each item
          // key={item.id} gives a unique key to each card
          <div className="veg-card" key={item.id}>

            {/* Food image section */}
            <div className="veg-image">

              {/* Display food image and food name */}
              <img src={item.image} alt={item.name} />

              {/* Display PURE VEG label */}
              <span className="veg-tag">PURE VEG</span>
            </div>

            {/* Food details section */}
            <div className="veg-details">

              {/* Display food name */}
              <h3>{item.name}</h3>

              {/* Display five-star rating */}
              <div className="veg-rating">★★★★★</div>

              {/* Display food price */}
              <div className="veg-bottom">
                <h4>₹{item.price}</h4>
              </div>

              {/* Add to Cart button */}
              <button className="add-to-cart-btn"

                // When the button is clicked, add the selected item to Redux cart
                // Display success message using toast
                onClick={() => {dispatch(addToCart(item));
                                                         toast.success(`${item.name} added to cart successfully!`);}}>  
                     +        Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
      {/* Food cards section ends here */}

      {/* Footer section starts here */}
      <footer className="veg-footer">

        {/* Display welcome message */}
        <p>✦ welcome foodie ✦</p>

        {/* Display footer description */}
        <span>Experience The Royal Taste Of Vegetarian Food</span>
      </footer>
      {/* Footer section ends here */}

    </div>
  );
}

// Export Veg component so it can be used in App.jsx
export default Veg;
