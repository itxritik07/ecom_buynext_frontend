import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useOrder } from "../hooks/useOrder.js";
import Navbar from "../components/Navbar.jsx";


const Checkout = () => {
    const navigate = useNavigate();
    const { loading, error, handleCreateOrder } = useOrder();
    const [paymentMethod, setPaymentMethod] = useState("COD");

    const {
        cartItems,
        totalPrice: totalAmount,
        handleClearCart: clearCart
    } = useCart();

    const [address, setAddress] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pinCode: ""
    });


    const addressFields = [
        { name: "fullName", label: "Full Name", type: "text" },
        { name: "email", label: "Email Address", type: "email" },
        { name: "phone", label: "Phone Number", type: "tel" },
        { name: "address", label: "Street Address", type: "text" },
        { name: "city", label: "City", type: "text" },
        { name: "state", label: "State", type: "text" },
        { name: "pinCode", label: "PIN Code", type: "text" }
    ];


    const handleChange = (e) => {
        const { name, value } = e.target;

        setAddress((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        const orderData = {
            items: cartItems.map((item) => ({
                productId: item._id,
                quantity: item.quantity
            })),
            address,
            paymentMethod
        };

        const success = await handleCreateOrder(orderData);

        if (success) {
            clearCart();
            navigate("/my-orders");
        }
    };


    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR"
        }).format(price);
    };


    if (!cartItems.length) {
        return (
            <main className="min-h-screen flex flex-col items-center
                justify-center gap-5 px-4 text-white">

                <h1 className="text-2xl font-semibold">
                    Your cart is empty
                </h1>

                <Link
                    to="/products"
                    className="rounded-xl border border-indigo-400/30
                    bg-indigo-500/10 px-6 py-3 text-indigo-200
                    hover:bg-indigo-500/20 transition"
                >
                    Continue Shopping
                </Link>

            </main>
        );
    }


    return (

        <>

            <Navbar />

            <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8 lg:py-20 text-slate-100">

                <div className="max-w-6xl mx-auto">

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            Checkout
                        </h1>

                        <p className="text-slate-400 mt-2 text-sm">
                            Complete your order securely.
                        </p>
                    </div>


                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start"
                    >

                        {/* Shipping Details */}
                        <div className="lg:col-span-2 space-y-6">

                            <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-7">

                                <h2 className="text-xl font-semibold mb-6">
                                    Shipping Details
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    {addressFields.map((field) => (
                                        <div
                                            className={field.name === "address" ? "sm:col-span-2" : ""}
                                            key={field.name}
                                        >

                                            <label
                                                className="block text-sm text-slate-300 mb-2"
                                                htmlFor={field.name}
                                            >
                                                {field.label}
                                            </label>

                                            <input
                                                className="w-full rounded-xl border border-white/10 bg-slate-950/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/10 transition"
                                                id={field.name}
                                                type={field.type}
                                                name={field.name}
                                                value={address[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.label}
                                                required
                                            />

                                        </div>
                                    ))}

                                </div>

                            </section>


                            {/* Payment Method */}
                            <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-7">

                                <h2 className="text-xl font-semibold mb-5">
                                    Payment Method
                                </h2>

                                <div className="space-y-3">

                                    {[
                                        {
                                            value: "COD",
                                            title: "Cash on Delivery",
                                            description: "Pay when your order arrives"
                                        },
                                        {
                                            value: "ONLINE",
                                            title: "Pay Online",
                                            description: "UPI, Cards and Net Banking"
                                        }
                                    ].map((method) => (

                                        <label
                                            key={method.value}
                                            className={`flex items-center gap-4 cursor-pointer rounded-xl border p-4 transition
                                            ${paymentMethod === method.value
                                                    ? "border-indigo-400/50 bg-indigo-500/10"
                                                    : "border-white/10 bg-white/5 hover:bg-white/10"
                                                }`}
                                        >

                                            <input
                                                className="accent-indigo-500 w-4 h-4"
                                                type="radio"
                                                name="paymentMethod"
                                                value={method.value}
                                                checked={
                                                    paymentMethod === method.value
                                                }
                                                onChange={(e) =>
                                                    setPaymentMethod(e.target.value)
                                                }
                                            />

                                            <div>
                                                <p className="font-medium">
                                                    {method.title}
                                                </p>

                                                <p className="text-xs text-slate-400 mt-1">
                                                    {method.description}
                                                </p>
                                            </div>

                                        </label>
                                    ))}

                                </div>

                            </section>

                        </div>


                        {/* Order Summary */}
                        <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-6 lg:sticky lg:top-24">

                            <h2 className="text-xl font-semibold mb-5">
                                Order Summary
                            </h2>

                            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">

                                {cartItems.map((item) => (

                                    <div
                                        className="flex items-center gap-3"
                                        key={item._id}
                                    >

                                        <img
                                            className="w-14 h-14 rounded-lg object-cover bg-white/5"
                                            src={item.imageUrl}
                                            alt={item.name}
                                        />

                                        <div className="flex-1 min-w-0">

                                            <h3 className="text-sm font-medium truncate">
                                                {item.name}
                                            </h3>

                                            <p className="text-xs text-slate-400 mt-1">
                                                Qty: {item.quantity}
                                            </p>

                                        </div>

                                        <p className="text-sm whitespace-nowrap">
                                            {formatPrice(
                                                item.price * item.quantity
                                            )}
                                        </p>

                                    </div>
                                ))}

                            </div>


                            <div className="border-t border-white/10  mt-6 pt-5 space-y-3">

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">
                                        Subtotal
                                    </span>

                                    <span>{formatPrice(totalAmount)}</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">
                                        Shipping
                                    </span>

                                    <span className="text-emerald-400">
                                        Free
                                    </span>
                                </div>

                                <div className="flex justify-between  border-t border-white/10 pt-4 font-semibold text-lg">

                                    <span>Total</span>

                                    <span className="text-indigo-300">
                                        {formatPrice(totalAmount)}
                                    </span>

                                </div>

                            </div>


                            {error && (
                                <p
                                    className="mt-4 rounded-lg border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300"
                                    role="alert"
                                >
                                    {error}
                                </p>
                            )}


                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-6 rounded-xl border border-indigo-400/30 bg-indigo-500/20 py-3.5 font-semibold text-indigo-100 hover:bg-indigo-500/30 hover:shadow-[0_0_25px_rgba(99,102,241,0.2)] backdrop-blur-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >

                                {loading ? "Processing..." : paymentMethod === "COD" ? "Place Order" : `Pay ${formatPrice(totalAmount)}`}

                            </button>

                            <p className="text-center text-xs text-slate-500 mt-4">

                                {paymentMethod === "ONLINE" ? "Secured by Razorpay" : "Pay securely upon delivery"}

                            </p>

                        </section>

                    </form>

                </div>

            </main>

        </>
    );
};

export default Checkout;