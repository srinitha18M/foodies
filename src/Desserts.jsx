
import React, { useState } from 'react';
import './Desserts.css';
import { toast, ToastContainer } from 'react-toastify';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';

function Desserts() {

  const [cart, setCart] = useState([]);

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

 let dispatch = useDispatch();

  return (
    <div className="dessert-container">
    <ToastContainer position="bottom-center" autoClose={2000} />
      {/* HEADER */}

      <header className="dessert-header">

        <p className="dessert-top">
          PREMIUM DESSERT COLLECTION
        </p>

        <div className="dessert-line"></div>

        <h2>Our Desserts Menu</h2>

        <p className="dessert-subtitle">
          Sweet Moments • Rich Flavours • Royal Experience
        </p>

      </header>

     
      {/* DESSERT GRID */}

      <div className="dessert-grid">

        {dessertItems.map(item => (

          <div className="dessert-card" key={item.id}>

            <div className="dessert-image">

              <img src={item.image} alt={item.name} />

              <span className="dessert-tag">
                SWEET SPECIAL
              </span>

            </div>

            <div className="dessert-details">

              <h3>{item.name}</h3>

              <div className="dessert-rating">
                ★★★★★
              </div>

              <div className="dessert-bottom">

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

      {/* FOOTER */}

      <footer className="dessert-footer">


        <span>
          Sweet Moments Deserve A Royal Experience
        </span>

      </footer>

    </div>
  );
}

export default Desserts;
