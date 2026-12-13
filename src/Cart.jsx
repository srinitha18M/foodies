
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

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
        <div style={{
            textAlign: "center",
            backgroundColor: "#080808",
            minHeight: "100vh",
            padding: "30px",
            color: "white"
        }}>

            <h1 style={{ color: "gold" }}>My Cart 🛒</h1>

            <div style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "20px"
            }}>

                {cartItems.map((item, index) => (

                    <div key={item.id || index} style={{
                        width: "250px",
                        padding: "15px",
                        backgroundColor: "#171717",
                        border: "1px solid gold",
                        borderRadius: "12px",
                        color: "white"
                    }}>

                        <img
                            src={item.image}
                            alt={item.name}
                            style={{
                                width: "100%",
                                height: "150px",
                                objectFit: "cover",
                                borderRadius: "8px"
                            }}
                        />

                        <h2>{item.name}</h2>

                        <h3 style={{ color: "gold" }}>
                            Price: ₹{item.price}
                        </h3>

                        <p>
                            Quantity: {item.quantity}
                        </p>

                        <button
                            onClick={() => dispatch(addToCart(item))}
                        >
                            Add +
                        </button>

                        <h3 style={{ color: "gold" }}>
                            Subtotal: ₹{
                                Number(String(item.price).replace(/[^\d.]/g, "")) *
                                item.quantity
                            }
                        </h3>

                        <button>
                            Remove
                        </button>

                    </div>
                ))}

            </div>

            {cartItems.length === 0 ? (

                <h2 style={{ color: "white" }}>
                    Your Cart is Empty!
                </h2>

            ) : (

                <div style={{
                    marginTop: "35px",
                    padding: "25px",
                    border: "1px solid gold",
                    borderRadius: "12px",
                    backgroundColor: "#171717"
                }}>

                    <h2 style={{ color: "gold" }}>
                        Order Summary
                    </h2>

                    <h3 style={{ color: "white" }}>
                        Total Items: {totalItems}
                    </h3>

                    <h1 style={{
                        color: "white",
                        fontSize: "30px",
                        fontWeight: "bold"
                    }}>
                        Total Price: ₹{totalPrice}
                    </h1>

                </div>

            )}

        </div>
    );
}

export default Cart;
