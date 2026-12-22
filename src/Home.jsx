
import React from 'react';
// Import CSS file for styling the Home page
import './Home.css';

// Import toast to show success messages and ToastContainer to display them
import { toast, ToastContainer } from 'react-toastify';

// Import useDispatch to send actions to Redux
import { useDispatch } from 'react-redux';

// Import addToCart action from CartSlice
import { addToCart } from './CartSlice';

function Home() {

  // useDispatch helps to send data to the Redux store
  const dispatch = useDispatch();

  // Array that stores all food categories and their food items
  const foodCategories = [
    {
      // First food category
      title: 'VEG DELIGHTS',
      subtitle: 'Fresh, flavourful and purely vegetarian',

      // List of vegetarian food items
      items: [
        {
          id: 11,
          name: 'Paneer Butter Masala',
          price: 220,
          image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'
        },
        {
          id: 12,
          name: 'Veg Biryani',
          price: 180,
          image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500'
        },
        {
          id: 13,
          name: 'Masala Dosa',
          price: 100,
          image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500'
        },
        {
          id: 14,
          name: 'Veg Fried Rice',
          price: 150,
          image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500'
        },
        {
          id: 15,
          name: 'Paneer Tikka',
          price: 190,
          image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500'
        }
      ]
    },

    {
      // Second food category
      title: 'NON-VEG SPECIALS',
      subtitle: 'Rich taste and unforgettable flavours',

      // List of non-vegetarian food items
      items: [
        {
          id: 16,
          name: 'Chicken Biryani',
          price: 250,
          image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500'
        },
        {
          id: 17,
          name: 'Butter Chicken',
          price: 280,
          image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'
        },
        {
          id: 18,
          name: 'Chicken Tikka',
          price: 240,
          image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500'
        },
        {
          id: 19,
          name: 'Fish Fry',
          price: 260,
          image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500'
        },
        {
          id: 20,
          name: 'Mutton Curry',
          price: 320,
          image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500'
        }
      ]
    },

    {
      // Third food category
      title: 'ROYAL DESSERTS',
      subtitle: 'Sweet endings for beautiful moments',

      // List of dessert items
      items: [
        {
          id: 6,
          name: 'Chocolate Cake',
          price: 180,
          image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500'
        },
        {
          id: 7,
          name: 'Ice Cream',
          price: 100,
          image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500'
        },
        {
          id: 8,
          name: 'Brownie',
          price: 150,
          image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500'
        },
        {
          id: 9,
          name: 'Gulab Jamun',
          price: 90,
          image: 'https://images.unsplash.com/photo-1666190092159-4c4a5f5e2e9a?w=500'
        },
        {
          id: 10,
          name: 'Cheesecake',
          price: 200,
          image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500'
        }
      ]
    },

    {
      // Fourth food category
      title: 'COOL DRINKS',
      subtitle: 'Refresh yourself with every sip',

      // List of cool drinks
      items: [
        {
          id: 21,
          name: 'Fresh Orange Juice',
          price: 90,
          image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500'
        },
        {
          id: 22,
          name: 'Strawberry Milkshake',
          price: 120,
          image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500'
        },
        {
          id: 23,
          name: 'Cold Coffee',
          price: 110,
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
        },
        {
          id: 24,
          name: 'Mojito',
          price: 100,
          image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500'
        },
        {
          id: 25,
          name: 'Watermelon Juice',
          price: 80,
          image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500'
        }
      ]
    }
  ];

  // Function to add the selected food item to the cart
  const handleAddToCart = (item) => {

    // Send the selected item to Redux using dispatch
    dispatch(addToCart(item));

    // Show a success message after adding the item
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <div className="home-container">

      {/* ToastContainer displays messages at the top-right corner */}
      {/* autoClose closes the message after 2 seconds */}
      {/* theme dark gives the message a dark style */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="dark"
      />

      {/* HERO SECTION - Displays the main welcome content */}

      <section className="home-hero">

        {/* Displays the welcome message */}
        <p className="hero-top">✦ WELCOME TO FOODIE ✦</p>

        {/* Main heading of the website */}
        {/* span is used to style the word Royal separately */}
        <h1>
          Taste The <span>Royal</span> Flavours
        </h1>

        {/* Short description about the restaurant */}
        <p className="hero-description">
          Experience luxury dining with delicious food,
          fresh ingredients and unforgettable flavours.
        </p>

        {/* Displays a decorative line */}
        <div className="hero-line"></div>

        {/* Displays the menu heading */}
        <h2>OUR EXCLUSIVE MENU</h2>

        {/* Displays a subtitle below the menu heading */}
        <p className="hero-subtitle">
          Crafted With Passion • Served With Love
        </p>

      </section>

      {/* FOOD CATEGORIES SECTION */}

      <main className="menu-container">

        {/* map() goes through each food category one by one */}
        {/* category represents the current food category */}
        {foodCategories.map((category) => (

          // Displays one section for each food category
          // key gives each category a unique identification
          <section className="food-section" key={category.title}>

            {/* CATEGORY HEADING SECTION */}

            <div className="section-heading">

              {/* Displays a line before the category heading */}
              <span className="heading-line"></span>

              {/* Displays the category name */}
              <h2>{category.title}</h2>

              {/* Displays a line after the category heading */}
              <span className="heading-line"></span>

              {/* Displays the category description */}
              <p>{category.subtitle}</p>

            </div>

            {/* FOOD CARDS SECTION */}

            <div className="home-grid">

              {/* map() goes through all items in the current category */}
              {/* item represents one food item */}
              {category.items.map((item) => (

                // Creates a separate card for each food item
                <div className="home-card" key={item.id}>

                  {/* FOOD IMAGE SECTION */}

                  <div className="home-image">

                    {/* Displays the food image using its image URL */}
                    {/* alt displays the food name if the image cannot load */}
                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    {/* Displays PREMIUM label on the image */}
                    <span className="food-label">
                      PREMIUM
                    </span>

                  </div>

                  {/* FOOD DETAILS SECTION */}

                  <div className="home-card-details">

                    {/* Displays the food item name */}
                    <h3>{item.name}</h3>

                    {/* Displays five star rating symbols */}
                    <div className="home-rating">
                      ★★★★★
                    </div>

                    {/* Displays food price and status */}
                    <div className="home-card-bottom">

                      {/* Displays the food price with rupee symbol */}
                      <h4>₹{item.price}</h4>

                      {/* Displays the food freshness message */}
                      <span className="item-status">
                        Fresh & Delicious
                      </span>

                    </div>

                    {/* ADD TO CART BUTTON */}

                    <button
                      className="add-to-cart-btn"

                      // Calls handleAddToCart function when the button is clicked
                      // Passes the selected food item to the function
                      onClick={() => handleAddToCart(item)}
                    >
                      + Add to Cart
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </section>

        ))}

      </main>

      {/* FOOTER SECTION */}

      <footer className="home-footer">

        {/* Displays the restaurant name */}
        <h2>✦ FOODIE ✦</h2>

        {/* Displays the restaurant tagline */}
        <p>
          Good Food • Great Taste • Royal Experience
        </p>

        {/* Displays the copyright information */}
        <span>© 2026 FOODIE. ALL RIGHTS RESERVED.</span>

      </footer>

    </div>
  );
}

// Export Home component so it can be used in other files
export default Home;
