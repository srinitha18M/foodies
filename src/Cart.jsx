
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, clearCart, decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './Cart.css';
function Cart() {

    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cartItems.reduce(
        (total, item) => {
            const price = Number(
                String(item.price).replace(/[^\d.]/g, "")
            );

            return total + (price * item.quantity);
        },
        0
    );

    return (
        <div className="cart-container">

            <h1 className="cart-title">My Cart 🛒</h1>

           

            <div className="cart-items">
                 <ToastContainer position="top-right" autoClose={5000} />
                 <button className="clear-cart-btn"
                            onClick={() => {
                                dispatch(clearCart());
                                toast.info(
                                    `Cart cleared successfully!`
                                );
                            }}
                        >
                            Clear Cart
                        </button>

                {cartItems.map((item, index) => (

                    <div className="cart-card" key={item.id || index}>

                        <img
                            src={item.image}
                            alt={item.name}
                            className="cart-image"
                        />

                        <h2>{item.name}</h2>

                        <h3 className="cart-price">
                            Price: ₹{item.price}
                        </h3>

                        <p>Quantity: {item.quantity}</p>

                        <button
                            className="add-btn"
                            onClick={() => dispatch(addToCart(item))}
                        >
                            Add +
                        </button>

                        <button
                            className="remove-btn"
                            onClick={() => {
                                dispatch(removeFromCart(item));
                                toast.error(
                                    `Product ${item.name} removed from cart successfully!`
                                );
                            }}
                        >
                            Remove
                        </button>
                         
                    
                         <button
                            className="decrement-btn"
                            onClick={() => {
                                dispatch(decrementQuantity(item));
                                toast.info(
                                    `Product ${item.name} quantity updated!`
                                );
                            }}
                        >
                            -1
                        </button>
                        <h3 className="cart-subtotal">
                            Subtotal: ₹{
                                Number(
                                    String(item.price).replace(/[^\d.]/g, "")
                                ) * item.quantity
                            }
                        </h3>

                    </div>

                ))}

            </div>

            {cartItems.length === 0 ? (

                <h2 className="empty-cart">
                    Your Cart is Empty!
                </h2>

            ) : (

                <div className="order-summary">

                    <h2>Order Summary</h2>

                    <h3>
                        Total Items: {totalItems}
                    </h3>

                    <h1>
                        Total Price: ₹{totalPrice}
                    </h1>

                </div>

            )}

        </div>
    );
}

export default Cart;
