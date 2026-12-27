
import React, { useState } from "react";

// Import Link to navigate to Login page
import { Link } from "react-router-dom";

// useSelector is used to get cart data from Redux
// useDispatch is used to send actions to Redux
import { useSelector, useDispatch } from "react-redux";

// Import cart functions from CartSlice
import {
    addToCart,
    clearCart,
    decrementQuantity,
    removeFromCart
} from "./CartSlice";

// Import toast notifications
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import QRCode for payment
import QRCode from "react-qr-code";

// Import EmailJS, SweetAlert and Confetti
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {

    // Get cart items from Redux store
    const cartItems = useSelector(state => state.cart);

    // Dispatch Redux actions
    const dispatch = useDispatch();


    // Check whether the user is logged in
    const isLoggedIn = Boolean(localStorage.getItem("loggedInUser"));

    // Calculate total items
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate total price
    const totalPrice = cartItems.reduce(
        (total, item) => {

            const price = Number(
                String(item.price).replace(/[^\d.]/g, "")
            );

            return total + (price * item.quantity);
        },
        0
    );

    // Calculate tax and platform fee
    const Tax = totalPrice * 0.20;
    const platformfee = totalPrice * 0.10;

    // Calculate final amount
    const totalAmount = totalPrice + Tax + platformfee;

    // Store customer email
    const [customerEmail, setCustomerEmail] = useState("");

    // Generate order details
    const templateParams = {
        order_id: "ORDER" + Math.floor(100000 + Math.random() * 900000),

        orders: cartItems.map((item) => ({
            name: item.name,
            price: (Number(String(item.price).replace(/[^\d.]/g, "")) * item.quantity).toFixed(2),
            units: item.quantity,
        })),

        cost: {
            platformfee: platformfee,
            Tax: Tax,
            total: totalAmount.toFixed(2),
        },

        email: customerEmail,
    };

    // Checkout function
    let handleCheckout = () => {

        if (!customerEmail || !customerEmail.includes("@")) {
            toast.error("Please enter a valid email address!");
            return;
        }

        emailjs
            .send(
                "service_i8paur6",
                "template_2p3c9uu",
                templateParams,
                "J_xNwl6gZETuAbQZl"
            )

            .then(() => {

                Swal.fire({

                    icon: "success",
                    title: "✅ Order Placed!",
                    text: `Your order has been placed successfully.\nOrder ID: ${templateParams.order_id}`,

                    showConfirmButton: true,
                    confirmButtonText: "Track Order",
                    confirmButtonColor: "#2563eb",

                    showCancelButton: true,
                    cancelButtonText: "Close",
                    cancelButtonColor: "#ef4444",

                   // timer: 3000,
                  //  timerProgressBar: true,

                }).then((result) => {

                    if (result.isConfirmed) {

                        // Balloons from left side
                        confetti({
                            particleCount: 150,
                            angle: 60,
                            spread: 80,
                            startVelocity: 45,
                            origin: { x: 0, y: 0.7 },
                            shapes: [
                                confetti.shapeFromText({
                                    text: "🎈",
                                    scalar: 3
                                })
                            ],
                        });

                        // Balloons from right side
                        confetti({
                            particleCount: 150,
                            angle: 120,
                            spread: 80,
                            startVelocity: 45,
                            origin: { x: 1, y: 0.7 },
                            shapes: [
                                confetti.shapeFromText({
                                    text: "🎈",
                                    scalar: 3
                                })
                            ],
                        });
                    }
                });

            })

            .catch((error) => {
                console.error("Email sending failed:", error);
                Swal.fire({
                    icon: "error",
                    title: "Email Not Sent!",
                    text: "Please try again."
                });
            });
    };


    return (

        <div className="cart-container">

            {/* Cart Heading */}
            <h1 className="cart-title">My Cart 🛒</h1>

            <div className="cart-items">

                <ToastContainer position="top-right" autoClose={5000} />

                {/* CLEAR CART BUTTON */}
                <button
                    className="clear-cart-btn"
                    onClick={() => {
                        dispatch(clearCart());
                        toast.info("Cart cleared successfully!");
                    }}
                >
                    Clear Cart
                </button>

                {/* DISPLAY CART ITEMS */}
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

                        {/* ADD BUTTON */}
                        <button
                            className="add-btn"
                            onClick={() => dispatch(addToCart(item))}
                        >
                            +1
                        </button>

                        {/* DECREASE BUTTON */}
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

                        {/* REMOVE BUTTON */}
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

                        {/* SUBTOTAL */}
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


            {/* EMPTY CART MESSAGE */}
            {cartItems.length === 0 ? (

                <h2 className="empty-cart">
                    Your Cart is Empty!
                </h2>

            ) : (

                <>

                    {/* CHECK LOGIN STATUS */}
                    {!isLoggedIn ? (

                        <div className="login-required">

                            <h2>🔒 Login Required!</h2>

                            <h3>
                                Please Login to Place Your Order.
                            </h3>

                            <p>
                                Login to view your order summary,
                                scan the payment QR code and checkout.
                            </p>

                            {/* LOGIN LINK */}
                            <Link to="/login" className="login-cart-btn">
                                Login Now
                            </Link>
                        </div>

                    ) : (

                        <>

                            {/* PAYMENT QR CODE - ONLY AFTER LOGIN */}
                            <div className="payment-section">

                                <h2>Scan & Pay 📱</h2>

                                <QRCode
                                    value={`upi://pay?pa=9010929510@ybl&pn=LahariStore&am=${totalAmount.toFixed(2)}&cu=INR`}
                                />

                            </div>


                            {/* ORDER SUMMARY - ONLY AFTER LOGIN */}
                            <div className="order-summary">

                                <h2>Order Summary</h2>

                                <h3>
                                    Total Items: {totalItems}
                                </h3>

                                <h3>
                                    Subtotal: ₹{totalPrice.toFixed(2)}
                                </h3>

                                <h3>
                                    Tax (20%): ₹{Tax.toFixed(2)}
                                </h3>

                                <h3>
                                    Platform Fee (10%): ₹{platformfee.toFixed(2)}
                                </h3>

                                <h6>
                                    Including all additional charges
                                </h6>

                                <h1>
                                    Total Price: ₹{totalAmount.toFixed(2)}
                                </h1>

                            </div>


                            {/* EMAIL INPUT - ONLY AFTER LOGIN */}
                            <div className="email-section">

                                <label>
                                    📧 Enter your Gmail to receive order confirmation
                                </label>

                                <input
                                    type="email"
                                    value={customerEmail}
                                    onChange={(e) =>
                                        setCustomerEmail(e.target.value)
                                    }
                                    placeholder="you@example.com"
                                />

                            </div>


                            {/* CHECKOUT BUTTON */}
                            <button onClick={handleCheckout}>
                                Checkout
                            </button>

                        </>

                    )}

                </>

            )}

        </div>

    );
}

// Export Cart component
export default Cart;