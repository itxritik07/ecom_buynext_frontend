import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../store/cartSlice.js";


export const useCart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const cartItems = useSelector((state) =>
        state.cart.items
    );


    // Total quantity of products
    const totalQuantity = cartItems.reduce((total, item) =>
        total + item.quantity, 0
    );


    // Total price of products
    const totalPrice = cartItems.reduce((total, item) =>
        total + item.price * item.quantity, 0
    );


    // Add product
    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        navigate("/cart");
    };


    // Remove product
    const handleRemoveFromCart = (id) => {
        dispatch(removeFromCart(id));
    };


    // Increase quantity
    const handleIncreaseQuantity = (id) => {
        dispatch(increaseQuantity(id));
    };


    // Decrease quantity
    const handleDecreaseQuantity = (id) => {
        dispatch(decreaseQuantity(id));
    };


    // Clear cart
    const handleClearCart = () => {
        dispatch(clearCart());
    };

    return {
        cartItems,
        totalQuantity,
        totalPrice,
        handleAddToCart,
        handleRemoveFromCart,
        handleIncreaseQuantity,
        handleDecreaseQuantity,
        handleClearCart
    }
};