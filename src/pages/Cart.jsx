import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";
import Navbar from "../components/Navbar.jsx";
import { dangerButton, glassCard, decreaseButton, increaseButton, tertiaryButton } from "../components/Styles.jsx";
import Footer from "../components/Footer.jsx";



const Cart = () => {
    const {
        cartItems,
        totalQuantity,
        totalPrice,
        handleRemoveFromCart,
        handleIncreaseQuantity,
        handleDecreaseQuantity,
        handleClearCart
    } = useCart();


    // Empty cart
    if (cartItems.length === 0) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-screen items-center justify-center px-4 py-24">

                    <div className={`${glassCard} w-full max-w-md p-8 text-center sm:p-12`}>

                        {/* Cart icon */}
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10">

                            <svg
                                className="h-10 w-10 text-indigo-300"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 3h2l2.4 12h11.2L21 7H6M9 21a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z"
                                />
                            </svg>

                        </div>

                        <h1 className="text-2xl font-bold text-white sm:text-3xl">
                            Your cart is empty
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                            Looks like you haven't added any products to your cart yet.
                        </p>

                        <Link
                            to="/products"
                            className={`${tertiaryButton} mt-7 inline-block text-sm`}
                        >
                            Continue Shopping
                        </Link>

                    </div>

                </main>
            </>
        );
    };


    return (
        <>
            <Navbar />

            <main className="min-h-screen px-4 pb-12 pt-24 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-7xl">

                    {/* Page heading */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                Shopping Cart
                            </h1>

                            <p className="mt-1.5 text-sm text-slate-400">
                                Manage the products in your cart.
                            </p>
                        </div>

                        <button
                            onClick={handleClearCart}
                            className={`${dangerButton} px-4 py-2 text-sm`}
                        >
                            Clear Cart
                        </button>

                    </div>


                    {/* Cart layout */}
                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                        {/* Cart items */}
                        <div className="space-y-3 lg:col-span-2">

                            {/* Cart items heading */}
                            <div className="mb-4 flex items-center justify-between">

                                <h2 className="font-semibold text-slate-200">
                                    Cart Items
                                </h2>

                                <span className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                                    {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
                                </span>

                            </div>


                            {cartItems.map((item) => (

                                <div
                                    className={`${glassCard} p-3 transition-all duration-300 hover:border-indigo-400/20 sm:p-4`}
                                    key={item._id}
                                >

                                    <div className="flex items-start gap-3 sm:gap-4">

                                        {/* Product image */}
                                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-2 sm:h-28 sm:w-28">

                                            <img
                                                className="h-full w-full object-contain"
                                                src={item.imageUrl}
                                                alt={item.name}
                                            />

                                        </div>


                                        {/* Product details */}
                                        <div className="min-w-0 flex-1">

                                            <div className="flex flex-col justify-between gap-2 sm:flex-row">

                                                <div className="min-w-0">

                                                    <h2 className="wrap-break-words text-sm font-semibold text-white sm:text-base">
                                                        {item.name}
                                                    </h2>

                                                    <p className="mt-1 text-xs text-slate-400">
                                                        {item.category?.name}
                                                    </p>

                                                    <p className="mt-2 text-sm font-semibold text-indigo-300">
                                                        ₹{item.price.toLocaleString("en-IN")}
                                                    </p>

                                                </div>


                                                {/* Item total */}
                                                <div className="shrink-0 sm:text-right">

                                                    <p className="text-xs text-slate-500">
                                                        Item Total
                                                    </p>

                                                    <p className="mt-1 text-base font-bold text-white">
                                                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                                    </p>

                                                </div>

                                            </div>


                                            {/* Quantity and remove button */}
                                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                                                {/* Quantity controls */}
                                                {/* Quantity Controls */}
                                                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 p-1 backdrop-blur-xl">

                                                    {/* Decrease Quantity */}
                                                    <button
                                                        type="button"
                                                        className={decreaseButton}
                                                        onClick={() => handleDecreaseQuantity(item._id)}
                                                        disabled={item.quantity === 1}
                                                        aria-label={`Decrease quantity of ${item.name}`}
                                                    >
                                                        <svg
                                                            className="h-4 w-4"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                        >
                                                            <path d="M5 12h14" />
                                                        </svg>
                                                    </button>


                                                    {/* Quantity */}
                                                    <span className="flex min-w-8 items-center justify-center text-sm font-semibold tabular-nums text-white">
                                                        {item.quantity}
                                                    </span>


                                                    {/* Increase Quantity */}
                                                    <button
                                                        type="button"
                                                        className={increaseButton}
                                                        onClick={() => handleIncreaseQuantity(item._id)}
                                                        disabled={item.quantity >= item.stock}
                                                        aria-label={`Increase quantity of ${item.name}`}
                                                    >
                                                        <svg
                                                            className="h-4 w-4"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                        >
                                                            <path d="M12 5v14M5 12h14" />
                                                        </svg>
                                                    </button>

                                                </div>


                                                <button
                                                    className={dangerButton}
                                                    onClick={() => handleRemoveFromCart(item._id)}
                                                >
                                                    Remove
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            ))}


                            {/* Continue shopping */}
                            <Link
                                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-xl transition-all hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-indigo-200"
                                to="/products"
                            >
                                <span>←</span>
                                Continue Shopping
                            </Link>

                        </div>


                        {/* Order summary */}
                        <div className={`${glassCard} h-fit p-5 sm:p-6 lg:sticky lg:top-24`}>

                            <h2 className="text-xl font-bold text-white">
                                Order Summary
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Review your order before checkout.
                            </p>


                            <div className="mt-6 space-y-4">

                                {/* Total items */}
                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-slate-400">
                                        Total Items
                                    </span>

                                    <span className="font-medium text-slate-200">
                                        {totalQuantity}
                                    </span>

                                </div>


                                {/* Subtotal */}
                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-slate-400">
                                        Subtotal
                                    </span>

                                    <span className="font-medium text-slate-200">
                                        ₹{totalPrice.toLocaleString("en-IN")}
                                    </span>

                                </div>


                                <div className="border-t border-white/10" />


                                {/* Total amount */}
                                <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-4">

                                    <p className="text-sm text-indigo-200/70">
                                        Total Amount
                                    </p>

                                    <p className="mt-1 text-2xl font-bold tracking-tight text-white">
                                        ₹{totalPrice.toLocaleString("en-IN")}
                                    </p>

                                </div>

                            </div>


                            {/* Checkout button */}
                            <Link
                                className={`${tertiaryButton} mt-6 block w-full text-center text-sm`}
                                to="/checkout"
                            >
                                Proceed to Checkout →
                            </Link>


                            {/* Secure checkout */}
                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">

                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                >
                                    <rect
                                        x="5"
                                        y="10"
                                        width="14"
                                        height="11"
                                        rx="2"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        d="M8 10V7a4 4 0 118 0v3"
                                    />
                                </svg>

                                Secure Checkout

                            </div>

                        </div>

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Cart;