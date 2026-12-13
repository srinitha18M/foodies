
import React, { useState } from 'react';
import './Home.css';
import { toast, ToastContainer } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

function Home() {

  const [cart, setCart] = useState([]);

  const foodCategories = [
    
    {
      items: [
        { id: 6, name: 'Chocolate Cake', price: 180, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
        { id: 7, name: 'Ice Cream', price: 100, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
        { id: 8, name: 'Brownie', price: 150, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
        { id: 9, name: 'Gulab Jamun', price: 90, image: 'https://images.unsplash.com/photo-1666190092159-4c4a5f5e2e9a?w=500' },
        { id: 10, name: 'Cheesecake', price: 200, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500' }
      ]
    },
    {
      items: [
        { id: 11, name: 'Paneer Butter Masala', price: 220, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
        { id: 12, name: 'Veg Biryani', price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
        { id: 13, name: 'Masala Dosa', price: 100, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500' },
        { id: 14, name: 'Veg Fried Rice', price: 150, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
        { id: 15, name: 'Paneer Tikka', price: 190, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' }
      ]
    },
    {
      items: [
        { id: 16, name: 'Chicken Biryani', price: 250, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' },
        { id: 17, name: 'Butter Chicken', price: 280, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
        { id: 18, name: 'Chicken Tikka', price: 240, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
        { id: 19, name: 'Fish Fry', price: 260, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
        { id: 20, name: 'Mutton Curry', price: 320, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' }
      ]
    }
  ];
  let dispatch = useDispatch();
  return (
    <div className="home-container">
    <ToastContainer position="bottom-center" autoClose={2000} />
      {/* HERO SECTION */}

      <section className="home-hero">

        <p className="hero-top">Welcome to Foodie</p>

        <h1>
          Taste The <span>Royal</span> Flavours
        </h1>

        <p className="hero-description">
          Experience luxury dining with delicious food,
          fresh ingredients and unforgettable flavours.
        </p>

        <div className="hero-line"></div>

        <h2>Explore Our Menu</h2>

      </section>


      {/* FOOD CATEGORIES */}

      {foodCategories.map((category, index) => (

        <section className="food-section" key={category.title}>

          <div className="section-heading">
            <span>✦</span>
            <h2>{category.title}</h2>
            <span>✦</span>

            <p>{category.subtitle}</p>
          </div>

          <div className="home-grid">

            {category.items.map(item => (

              <div className="home-card" key={item.id}>

                <div className="home-image">

                  <img src={item.image} alt={item.name} />

                  <span className="food-label">
                    PREMIUM
                  </span>

                </div>

                <div className="home-card-details">

                  <h3>{item.name}</h3>

                  <div className="home-rating">
                    ★★★★★
                  </div>

                  <div className="home-card-bottom">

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

        </section>

      ))}

      {/* FOOTER */}

      <footer className="home-footer">

        <h2>✦ FOODIE ✦</h2>

        <p>
          Good Food • Great Taste • Royal Experience
        </p>

      </footer>

    </div>
  );
}

export default Home;