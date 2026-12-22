
import React from 'react';
import './CoolDrinks.css';

// Import toast and ToastContainer to display success messages
import { toast, ToastContainer } from 'react-toastify';

// Import addToCart action from Redux CartSlice
import { addToCart } from './CartSlice';

// Import useDispatch to send actions to the Redux store
import { useDispatch } from 'react-redux';

function CoolDrinks() {

  // useDispatch is used to dispatch actions to the Redux store
  const dispatch = useDispatch();

  // Array containing all cool drink details
  // Each item has a unique id, name, price and image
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

      {/* ToastContainer displays notification messages on the screen */}
      {/* position sets the notification location and autoClose sets its closing time */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* HEADER SECTION */}

      <header className="cooldrinks-header">

        {/* Displays the main heading above the drinks collection */}
        <p className="cooldrinks-top">
          PREMIUM REFRESHMENT COLLECTION
        </p>

        {/* Displays a decorative horizontal line */}
        <div className="cooldrinks-line"></div>

        {/* Displays a subtitle describing the drinks */}
        <p className="cooldrinks-subtitle">
          Fresh Flavours • Chilled Drinks • Ultimate Refreshment
        </p>

      </header>

      {/* DRINK CARDS SECTION */}

      <div className="cooldrinks-grid">

        {/* map() iterates through the coolDrinkItems array */}
        {/* For every item, it creates one drink card */}
        {coolDrinkItems.map(item => (

          // key uniquely identifies each drink card in React
          <div className="cooldrinks-card" key={item.id}>

            {/* IMAGE SECTION */}

            <div className="cooldrinks-image">

              {/* Displays the drink image using its image URL */}
              {/* alt provides alternative text for the image */}
              <img src={item.image} alt={item.name} />

              {/* Displays a label on the drink image */}
              <span className="cooldrinks-tag">
                COOL DRINK
              </span>

            </div>

            {/* DRINK DETAILS SECTION */}

            <div className="cooldrinks-details">

              {/* Displays the drink name dynamically */}
              <h3>{item.name}</h3>

              {/* Displays five star rating symbols */}
              <div className="cooldrinks-rating">
                ★★★★★
              </div>

              {/* Contains the drink price and related details */}
              <div className="cooldrinks-bottom">

                {/* Displays the drink price with rupee symbol */}
                <h4>₹{item.price}</h4>

              </div>

              {/* ADD TO CART BUTTON */}

              <button
                className="cooldrinks-cart-btn"

                // onClick executes when the user clicks Add to Cart
                onClick={() => {

                  // dispatch sends the addToCart action to Redux
                  // item contains the selected drink details
                  dispatch(addToCart(item));

                  // Displays a success notification after adding the drink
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

      {/* FOOTER SECTION */}

      <footer className="cooldrinks-footer">

        {/* Displays the footer message at the bottom of the page */}
        <span>
          Refresh Your Moments With Our Delicious Cool Drinks
        </span>

      </footer>

    </div>
  );
}

// Export the component so it can be imported and used in other components
export default CoolDrinks;
