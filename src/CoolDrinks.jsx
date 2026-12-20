
import React from 'react';
import './CoolDrinks.css';
import { toast, ToastContainer } from 'react-toastify';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';

function CoolDrinks() {

  const dispatch = useDispatch();

  const coolDrinkItems = [
    {
      id: 101,
      name: 'Coca Cola',
      price: 60,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500'
    },
    {
      id: 102,
      name: 'Pepsi',
      price: 55,
      image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500'
    },
    {
      id: 103,
      name: 'Sprite',
      price: 50,
      image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500'
    },
    {
      id: 104,
      name: 'Fanta Orange',
      price: 55,
      image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500'
    },
    {
      id: 105,
      name: 'Mountain Dew',
      price: 60,
      image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=500'
    },
    {
      id: 106,
      name: '7UP',
      price: 50,
      image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500'
    },
    {
      id: 107,
      name: 'Red Bull',
      price: 120,
      image: 'https://images.unsplash.com/photo-1613379290338-7b7c6e5c7f8a?w=500'
    },
    {
      id: 108,
      name: 'Fresh Lime Soda',
      price: 70,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500'
    },
    {
      id: 109,
      name: 'Mango Juice',
      price: 90,
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500'
    },
    {
      id: 110,
      name: 'Orange Juice',
      price: 85,
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500'
    },
    {
      id: 111,
      name: 'Watermelon Juice',
      price: 80,
      image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500'
    },
    {
      id: 112,
      name: 'Pineapple Juice',
      price: 90,
      image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500'
    },
    {
      id: 113,
      name: 'Strawberry Milkshake',
      price: 120,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500'
    },
    {
      id: 114,
      name: 'Chocolate Milkshake',
      price: 130,
      image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500'
    },
    {
      id: 115,
      name: 'Cold Coffee',
      price: 110,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
    },
    {
      id: 116,
      name: 'Oreo Milkshake',
      price: 140,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500'
    },
    {
      id: 117,
      name: 'Lemon Iced Tea',
      price: 75,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500'
    },
    {
      id: 118,
      name: 'Blue Lagoon',
      price: 100,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500'
    },
    {
      id: 119,
      name: 'Virgin Mojito',
      price: 110,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500'
    },
    {
      id: 120,
      name: 'Badam Milk',
      price: 90,
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500'
    }
  ];

  return (
    <div className="cooldrinks-container">

      <ToastContainer position="top-right" autoClose={2000} />

      {/* HEADER */}

      <header className="cooldrinks-header">

        <p className="cooldrinks-top">
          PREMIUM REFRESHMENT COLLECTION
        </p>

        <div className="cooldrinks-line"></div>

        <p className="cooldrinks-subtitle">
          Fresh Flavours • Chilled Drinks • Ultimate Refreshment
        </p>

      </header>

      {/* DRINK CARDS */}

      <div className="cooldrinks-grid">

        {coolDrinkItems.map(item => (

          <div className="cooldrinks-card" key={item.id}>

            <div className="cooldrinks-image">

              <img src={item.image} alt={item.name} />

              <span className="cooldrinks-tag">
                COOL DRINK
              </span>

            </div>

            <div className="cooldrinks-details">

              <h3>{item.name}</h3>

              <div className="cooldrinks-rating">
                ★★★★★
              </div>

              <div className="cooldrinks-bottom">

                <h4>₹{item.price}</h4>

              </div>

              <button
                className="cooldrinks-cart-btn"
                onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(
                    `${item.name} added to cart successfully!`
                  );
                }}
              >
                + Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* FOOTER */}

      <footer className="cooldrinks-footer">

        <span>
          Refresh Your Moments With Our Delicious Cool Drinks
        </span>

      </footer>

    </div>
  );
}

export default CoolDrinks;