import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.js";

// Load cart from localStorage: localStorage prevents the cart items from disappearing.
const loadCart = () => {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
        return [];
    }
};

export const store = configureStore({
    reducer: {
        cart: cartReducer
    },
    preloadedState: {
        cart: {
            items: loadCart()
        }
    }
});

// Save cart to localStorage
store.subscribe(() => {
    localStorage.setItem(
        "cart",
        JSON.stringify(store.getState().cart.items)
    );
});