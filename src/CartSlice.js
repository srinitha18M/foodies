
 // Import createSlice from Redux Toolkit to create the cart slice
import { createSlice } from "@reduxjs/toolkit";

// createSlice is used to create the cart state and its functions
let cartSlice = createSlice({

    // Name of the Redux slice
    name: "cart",

    // Initial state is an empty array because the cart has no products initially
    initialState: [], 

    // reducers contains all functions used to manage the cart
    reducers: {

        // ADD TO CART FUNCTION
        // This function adds a new product to the cart
        addToCart: (state, action) => {

           // find() checks whether the selected product already exists in the cart
           // action.payload contains the product details sent from the component
           let existingItem = state.find( item => item.name === action.payload.name)

            // If the product already exists in the cart
            if(existingItem)
            {
                // Increase the existing product quantity by 1
                existingItem.quantity += 1; 
            }

            // If the product does not exist in the cart
            else{

                // Copy all product details and set its quantity to 1
                let finalObject = {...action.payload,quantity:1};

                // Add the new product to the cart array
                state.push(finalObject);
            }
        },

        // REMOVE FROM CART FUNCTION
        // This function removes a selected product from the cart
        removeFromCart: (state, action) => {

          // findIndex() finds the position of the selected product
          let itemindex = state.findIndex( (item) => item.name === action.payload.name);

          // Checks whether the product is found in the cart
          if (itemindex != -1) {

            // splice() removes the product from the cart array
            state.splice(itemindex, 1);
      }
    },

    // INCREMENT QUANTITY FUNCTION
    // This function increases the quantity of a product
    incrementQuantity: (state, action) => {

          // Finds the position of the selected product in the cart
          let itemindex = state.findIndex( (item) => item.name === action.payload.name);

          // Checks whether the product exists
          if (itemindex != -1) {

            // Increases the product quantity by 1
            state[itemindex].quantity += 1;
      }
    },

    // DECREMENT QUANTITY FUNCTION
    // This function decreases the quantity of a product
    decrementQuantity: (state, action) => {

  // Find the position of the selected product in the cart
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );

  // Check whether the product exists
  if (itemindex !== -1) {

    // Remove item if quantity is 1
    if (state[itemindex].quantity === 1) {
      state.splice(itemindex, 1);
    } 
    // Otherwise, decrement quantity by 1
    else {
      state[itemindex].quantity -= 1;
      }
    }
    },

    // CLEAR CART FUNCTION
    // This function clears all products from the cart
    clearCart: (state) => (

          // Returns an empty array to make the cart empty
          state = []
    )
    }
    },
);

// Export all reducer functions as actions
// These actions are imported and used in React components
export const {addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart} = cartSlice.actions; 

// Export the slice reducer so it can be imported into the Redux store
export default cartSlice.reducer;
