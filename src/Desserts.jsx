
import React, { useState } from 'react';

// Import CSS file for styling the Desserts page
import './Desserts.css';

// Import toast message and ToastContainer
import { toast, ToastContainer } from 'react-toastify';

// Import addToCart action from CartSlice
import { addToCart } from './CartSlice';

// Import useDispatch to send actions to Redux store
import { useDispatch } from 'react-redux';

// Desserts component starts here
function Desserts() {

  // Create cart state with an empty array as initial value
  const [cart, setCart] = useState([]);

  // Array containing all dessert items
  // Each item contains id, name, price and image
  const dessertItems = [
    { id: 1, name: 'Chocolate Cake', price: 180, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
    { id: 2, name: 'Vanilla Ice Cream', price: 100, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
    { id: 3, name: 'Chocolate Brownie', price: 150, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
    { id: 4, name: 'Gulab Jamun', price: 90, image: 'https://images.unsplash.com/photo-1666190092159-4c4a5f5e2e9a?w=500' },
    { id: 5, name: 'Cheesecake', price: 200, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500' },
    { id: 6, name: 'Chocolate Donut', price: 120, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500' },
    { id: 7, name: 'Strawberry Cake', price: 190, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' },
    { id: 8, name: 'Waffles', price: 160, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500' },
    { id: 9, name: 'Chocolate Mousse', price: 140, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500' },
    { id: 10, name: 'Fruit Salad', price: 110, image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500' },
    { id: 11, name: 'Red Velvet Cake', price: 220, image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500' },
    { id: 12, name: 'Cupcakes', price: 130, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500' },
    { id: 13, name: 'Pancakes', price: 170, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500' },
    { id: 14, name: 'Macarons', price: 180, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500' },
    { id: 15, name: 'Tiramisu', price: 210, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500' },
    { id: 16, name: 'Donut', price: 100, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500' },
    { id: 17, name: 'Strawberry Ice Cream', price: 120, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500' },
    { id: 18, name: 'Choco Lava Cake', price: 160, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
    { id: 19, name: 'Apple Pie', price: 190, image: 'https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=500' },
    { id: 20, name: 'Ice Cream Sundae', price: 180, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' }
  ];

  // useDispatch is used to send actions to Redux store
  let dispatch = useDispatch();

  return (

    // Main container for the Desserts page
    <div className="dessert-container">

      {/* Display notification when dessert is added to cart */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Header section starts here */}
      <header className="dessert-header">

        {/* Display page heading */}
        <p className="dessert-top">
          PREMIUM DESSERT COLLECTION
        </p>

        {/* Display decorative line */}
        <div className="dessert-line"></div>

        {/* Display subtitle */}
        <p className="dessert-subtitle">
          Sweet Moments • Rich Flavours • Royal Experience
        </p>

      </header>

      {/* Dessert grid section starts here */}
      <div className="dessert-grid">

        {/* map() displays all dessert items from the array */}
        {dessertItems.map(item => (

          // Create one card for each dessert
          // key={item.id} gives each card a unique key
          <div className="dessert-card" key={item.id}>

            {/* Dessert image section */}
            <div className="dessert-image">

              {/* Display dessert image and name */}
              <img src={item.image} alt={item.name} />

              {/* Display dessert category label */}
              <span className="dessert-tag">
                SWEET SPECIAL
              </span>

            </div>

            {/* Dessert details section */}
            <div className="dessert-details">

              {/* Display dessert name */}
              <h3>{item.name}</h3>

              {/* Display five-star rating */}
              <div className="dessert-rating">
                ★★★★★
              </div>

              {/* Display dessert price */}
              <div className="dessert-bottom">

                <h4>₹{item.price}</h4>

              </div>

              {/* Add to Cart button */}
              {/* dispatch() sends the selected dessert to Redux */}
              {/* addToCart(item) adds the dessert to the cart */}
              {/* toast.success() displays a success message */}
              <button className="add-to-cart-btn" onClick={() => {dispatch(addToCart(item));
                 toast.success(`${item.name} added to cart successfully!`);}}>  
                       + Add to Cart  
              </button>

            </div>

          </div>

        ))}

      </div>
      {/* Dessert grid section ends here */}

      {/* Footer section starts here */}
      <footer className="dessert-footer">

        {/* Display footer message */}
        <span>
          Sweet Moments Deserve A Royal Experience
        </span>

      </footer>
      {/* Footer section ends here */}

    </div>
  );
}

// Export Desserts component so it can be used in App.jsx
export default Desserts;