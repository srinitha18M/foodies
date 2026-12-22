
import React from "react";

// useSelector is used to get cart data from Redux
// useDispatch is used to send actions to Redux
import { useSelector, useDispatch } from "react-redux";

// Import cart functions from CartSlice
import { addToCart, clearCart, decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";

// Import toast to show messages and ToastContainer to display them
import { ToastContainer, toast } from "react-toastify";

// Import CSS file for toast notifications
import "react-toastify/dist/ReactToastify.css";

// Import QRCode to generate a payment QR code
import QRCode from "react-qr-code";

function Cart() {

    // useSelector gets all cart items from the Redux store
    // state.cart refers to the cart data stored in Redux
    const cartItems = useSelector(state => state.cart);

    // useDispatch helps to send actions to Redux
    const dispatch = useDispatch();

    // reduce() calculates the total amount of all products
    // It multiplies each product price by its quantity
    let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);

    // reduce() calculates the total number of items in the cart
    // It adds the quantity of every product
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculates the total price of all cart items
    const totalPrice = cartItems.reduce(
        (total, item) => {

            // Converts the price into a string and removes unwanted symbols
            // Number() converts the result into a number
            const price = Number(
                String(item.price).replace(/[^\d.]/g, "")
            );

            // Adds the current product total to the previous total
            return total + (price * item.quantity);
        },
        0 // Initial total value is zero
    );

    return (
        <div className="cart-container">

            {/* Displays the cart page heading */}
            <h1 className="cart-title">My Cart 🛒</h1>

           

            <div className="cart-items">

                 {/* Displays notification messages at the top-right corner */}
                 {/* autoClose closes the notification after 5 seconds */}
                 <ToastContainer position="top-right" autoClose={5000} />

                 {/* CLEAR CART BUTTON */}

                 <button className="clear-cart-btn"

                            // Runs when the Clear Cart button is clicked
                            onClick={() => {

                                // clearCart() removes all products from the cart
                                dispatch(clearCart());

                                // Displays a message after clearing the cart
                                toast.info(
                                    `Cart cleared successfully!`
                                );
                            }}
                        >
                            Clear Cart
                        </button>

                {/* map() displays each product stored in the cart */}
                {cartItems.map((item, index) => (

                    // Creates a separate card for each cart item
                    // item.id is used as a unique key
                    // index is used if item.id is not available
                    <div className="cart-card" key={item.id || index}>

                        {/* Displays the product image */}
                        {/* alt displays the product name if the image is unavailable */}
                        <img
                            src={item.image}
                            alt={item.name}
                            className="cart-image"
                        />

                        {/* Displays the product name */}
                        <h2>{item.name}</h2>

                        {/* Displays the price of one product */}
                        <h3 className="cart-price">
                            Price: ₹{item.price}
                        </h3>

                        {/* Displays the quantity of the product */}
                        <p>Quantity: {item.quantity}</p>

                        {/* ADD BUTTON */}

                        <button
                            className="add-btn"

                            // Increases the product quantity by adding the item again
                            onClick={() => dispatch(addToCart(item))}
                        >
                            +
                        </button>

                        {/* REMOVE BUTTON */}

                        <button
                            className="remove-btn"
                            onClick={() => {

                                // removeFromCart() removes the selected product from cart
                                dispatch(removeFromCart(item));

                                // Displays an error-style notification after removal
                                toast.error(
                                    `Product ${item.name} removed from cart successfully!`
                                );
                            }}
                        >
                            Remove
                        </button>
                         
                    
                         {/* DECREASE QUANTITY BUTTON */}

                         <button
                            className="decrement-btn"
                            onClick={() => {

                                // Decreases the quantity of the selected product
                                dispatch(decrementQuantity(item));

                                // Displays a message after updating the quantity
                                toast.info(
                                    `Product ${item.name} quantity updated!`
                                );
                            }}
                        >
                            -1
                        </button>

                        {/* SUBTOTAL SECTION */}

                        <h3 className="cart-subtotal">

                            {/* Calculates the price of one product multiplied by its quantity */}
                            Subtotal: ₹{
                                Number(
                                    String(item.price).replace(/[^\d.]/g, "")
                                ) * item.quantity
                            }
                        </h3>

                    </div>

                ))}

               {/* Displays the total amount of all products */}
               <h1>The total Amount {totalAmount} </h1>

               {/* Generates a QR code for UPI payment */}
               {/* pa = UPI ID */}
               {/* pn = Store name */}
               {/* am = Total payment amount */}
               {/* cu = Currency (Indian Rupees) */}
               <QRCode value = {`upi://pay?pa=9010929510@ybl&pn=LahariStore&am=${totalAmount.toFixed(2)}&cu=INR`} />

               </div>

            {/* Checks whether the cart is empty or contains products */}
            {cartItems.length === 0 ? (

                // If cartItems.length is zero, display this message
                <h2 className="empty-cart">
                    Your Cart is Empty!
                </h2>

            ) : (

                // If cart contains products, display the order summary
                <div className="order-summary">

                    {/* Order summary heading */}
                    <h2>Order Summary</h2>

                    {/* Displays the total number of products */}
                    <h3>
                        Total Items: {totalItems}
                    </h3>

                    {/* Displays the final price of all products */}
                    <h1>
                        Total Price: ₹{totalPrice}
                    </h1>

                </div>

            )}

        </div>
    );
}

// Exports Cart component so it can be used in other components
export default Cart;
