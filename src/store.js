// Import configureStore from Redux Toolkit to create the Redux store
import { configureStore } from "@reduxjs/toolkit";

// Import cartReducers from CartSlice to manage cart operations
import cartReducers from "./CartSlice"

// Create the Redux store using configureStore
const store = configureStore({
    // Define all reducers used in the application
    reducer: {
        // Create cart state and manage it using cartReducers
        cart: cartReducers
    }
});

// Export the store to use it in other components
export default store;