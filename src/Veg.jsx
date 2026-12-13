
import React, { useState } from 'react';
import './Veg.css';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';

function Veg() {

  const vegItems = [
    { id: 1, name: 'Paneer Butter Masala', price: 220, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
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
let dispatch = useDispatch();
return (
    <div className="veg-container">
     <ToastContainer position="bottom-center" autoClose={2000} />
      <header className="veg-header">
        <p>PREMIUM VEGETARIAN COLLECTION</p>
        <div className="gold-line"></div>
        <h2>Our Veg Menu</h2>
        <p className="subtitle">
          Fresh Ingredients • Authentic Flavours • Royal Taste
        </p>
      </header>

  
      <div className="veg-grid">
        {vegItems.map(item => (
          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="veg-tag">PURE VEG</span>
            </div>

            <div className="veg-details">
              <h3>{item.name}</h3>

              <div className="veg-rating">★★★★★</div>

              <div className="veg-bottom">
                <h4>₹{item.price}</h4>

              </div>

            <button className="add-to-cart-btn" onClick={() => {dispatch(addToCart(item));
							 toast.success(`${item.name} added to cart successfully!`);}}>  
	             +	Add to Cart
              </button>
              </div>
          </div>
        ))}
      </div>

      <footer className="veg-footer">
        <p>✦ welcome foodie ✦</p>
        <span>Experience The Royal Taste Of Vegetarian Food</span>
      </footer>

    </div>
  );
}

export default Veg;