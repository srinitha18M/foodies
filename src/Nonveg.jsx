
import React, { useState } from 'react';

// Import CSS file for styling the Nonveg page
import './Nonveg.css';

// Import toast message and ToastContainer
import { toast, ToastContainer } from 'react-toastify';

// Import addToCart action from CartSlice
import { addToCart } from './CartSlice';

// Import useDispatch to send actions to Redux store
import { useDispatch } from 'react-redux';

// Nonveg component starts here
function Nonveg() {

  // Create a cart state with an empty array as initial value
  const [cart, setCart] = useState([]);

  // Array containing all non-vegetarian food items
  // Each item contains id, name, price and image
  const nonVegItems = [
    { id: 1, name: 'Chicken Biryani', price: 250, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' },
    { id: 2, name: 'Butter Chicken', price: 280, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 3, name: 'Chicken Tikka', price: 240, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 4, name: 'Mutton Biryani', price: 320, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
    { id: 5, name: 'Fish Fry', price: 260, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 6, name: 'Chicken 65', price: 220, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 7, name: 'Tandoori Chicken', price: 300, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 8, name: 'Mutton Curry', price: 320, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
    { id: 9, name: 'Chicken Lollipop', price: 230, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500' },
    { id: 10, name: 'Prawn Masala', price: 290, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' },
    { id: 11, name: 'Egg Biryani', price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
    { id: 12, name: 'Chicken Kebab', price: 250, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500' },
    { id: 13, name: 'Fish Curry', price: 240, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 14, name: 'Chicken Shawarma', price: 160, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500' },
    { id: 15, name: 'Mutton Kebab', price: 310, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500' },
    { id: 16, name: 'Chicken Fried Rice', price: 200, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
    { id: 17, name: 'Prawn Fry', price: 280, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' },
    { id: 18, name: 'Chicken Noodles', price: 190, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
    { id: 19, name: 'Mutton Rogan Josh', price: 340, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
    { id: 20, name: 'Grilled Chicken', price: 300, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500' }
  ];

  // useDispatch is used to send actions to Redux store
  let dispatch = useDispatch();

  return (

    // Main container for the Nonveg page
    <div className="nonveg-container">

      {/* Display success notification when food is added to cart */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Header section starts here */}
      <header className="nonveg-header">

        {/* Display page heading */}
        <p className="nonveg-top">
          PREMIUM NON-VEGETARIAN COLLECTION
        </p>

        {/* Display decorative line */}
        <div className="nonveg-line"></div>

        {/* Display subtitle */}
        <p className="nonveg-subtitle">
          Authentic Spices • Fresh Ingredients • Royal Taste
        </p>

      </header>
      {/* Header section ends here */}

      {/* Food cards section starts here */}
      <div className="nonveg-grid">

        {/* map() displays every food item from the nonVegItems array */}
        {nonVegItems.map(item => (

          // Create one card for each food item
          // key={item.id} gives each card a unique key
          <div className="nonveg-card" key={item.id}>

            {/* Food image section */}
            <div className="nonveg-image">

              {/* Display food image and food name */}
              <img src={item.image} alt={item.name} />

              {/* Display NON VEG label */}
              <span className="nonveg-tag">
                NON VEG
              </span>

            </div>

            {/* Food details section */}
            <div className="nonveg-details">

              {/* Display food name */}
              <h3>{item.name}</h3>

              {/* Display five-star rating */}
              <div className="nonveg-rating">
                ★★★★★
              </div>

              {/* Display food price */}
              <div className="nonveg-bottom">

                <h4>₹{item.price}</h4>

              </div>

              {/* Add to Cart button */}
              {/* When clicked, selected food is added to Redux cart */}
              {/* toast.success() displays a success message */}
              <button className="add-to-cart-btn" onClick={() => {dispatch(addToCart(item));
                               toast.success(`${item.name} added to cart successfully!`);}}>  
                                     + Add to Cart  
                          </button>

            </div>
          </div>
        ))}

      </div>
      {/* Food cards section ends here */}

      {/* Footer section starts here */}
      <footer className="nonveg-footer">

        {/* Display footer message */}
        <span>
          Experience The Royal Taste Of Non-Vegetarian Food
        </span>

      </footer>
      {/* Footer section ends here */}

    </div>
  );
}

// Export Nonveg component so it can be used in App.jsx
export default Nonveg;
