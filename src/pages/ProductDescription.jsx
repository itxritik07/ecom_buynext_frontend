import { useEffect } from "react";
import { Link, useParams } from "react-router";
import Navbar from "../components/Navbar.jsx";
import { useProductDetails } from "../hooks/useProductDetails.js";
import { useCart } from "../hooks/useCart.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { glassClass } from "../components/Styles.jsx";
import Loader from "../components/Loader.jsx";
import Footer from "../components/Footer.jsx";


const ProductDescription = () => {
    const { id } = useParams();
    const { product, loading, error } = useProductDetails(id);
    const { cartItems, totalQuantity, handleAddToCart } = useCart();


    // Scroll to top when product changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);


    // Loading State
    if (loading) {
        return (
            <>
                <Navbar />

                <Loader />
            </>
        );
    }


    // Error or Product Not Found
    if (error || !product) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-screen items-center justify-center px-4">

                    <div className={`${glassClass} w-full max-w-md p-8 text-center`}>

                        <h1 className="text-xl font-semibold text-slate-100">
                            Unable to load product
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            {error || "The requested product was not found."}
                        </p>

                        <Link
                            className="mt-6 inline-block rounded-xl border border-sky-400/20 bg-sky-500/10 px-5 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20"
                            to="/products"
                        >
                            Back to Products
                        </Link>

                    </div>

                </main>
            </>
        );
    }


    // Cart Details
    const cartItem = cartItems.find(
        (item) => item._id === product._id
    );

    const cartQuantity = cartItem?.quantity || 0;


    // Stock Status
    const isOutOfStock = product.stock <= 0;

    const isLowStock =
        product.stock > 0 && product.stock <= 5;

    const isStockLimitReached =
        cartQuantity >= product.stock;


    const stockStatus = isOutOfStock
        ? "Out of Stock"
        : isLowStock
            ? "Low Stock"
            : "In Stock";


    const stockClass = isOutOfStock
        ? "border-red-400/20 bg-red-500/10 text-red-400"
        : isLowStock
            ? "border-amber-400/20 bg-amber-500/10 text-amber-400"
            : "border-emerald-400/20 bg-emerald-500/10 text-emerald-400";


    return (
        <>
            <Navbar />

            <main className="min-h-screen">

                <section className="mx-auto max-w-7xl space-y-6 px-4 pb-12 pt-24 sm:px-6 lg:px-8">

                    {/* Page Header */}
                    <div>

                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                            BuyNext Collection
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                            Product Details
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Discover everything about this product.
                        </p>

                    </div>


                    {/* Product Layout */}
                    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-6">


                        {/* Product Image Card */}
                        <div className={`${glassClass} overflow-hidden p-3 sm:p-5`}>

                            <div className="group relative flex h-72 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/20 sm:h-96 lg:h-112">

                                {product.imageUrl ? (

                                    <img
                                        className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105 sm:p-10"
                                        src={product.imageUrl}
                                        alt={product.name}
                                    />

                                ) : (

                                    <p className="text-sm text-slate-500">
                                        No image available
                                    </p>

                                )}


                                {/* Stock Badge */}
                                <span
                                    className={`absolute right-3 top-3 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-xl
                                    ${stockClass}`}
                                >
                                    {stockStatus}
                                </span>

                            </div>

                        </div>


                        {/* Product Details Card */}
                        <div className={`${glassClass} flex min-w-0 flex-col gap-5 p-5 sm:p-6`}>


                            {/* Category and Product Name */}
                            <div>

                                <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                                    {product.category?.name || "Uncategorized"}
                                </p>

                                <h2 className="mt-2 wrap-break-word text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                                    {product.name}
                                </h2>

                            </div>


                            {/* Price */}
                            <div className="border-b border-white/10 pb-5">

                                <p className="text-xs font-medium text-slate-400">
                                    Product Price
                                </p>

                                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                                    {formatCurrency(product.price)}
                                </p>

                            </div>


                            {/* Description */}
                            <div>

                                <h3 className="mb-2 text-base font-semibold text-slate-100">
                                    Description
                                </h3>

                                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-slate-400">
                                    {product.description || "No description available for this product."}
                                </p>

                            </div>


                            {/* Stock Information */}
                            <div className="grid grid-cols-2 gap-3">

                                <div className="rounded-xl border border-white/10 bg-slate-950/20 p-4">

                                    <p className="text-xs text-slate-400">
                                        Available Stock
                                    </p>

                                    <p className={`mt-1.5 text-lg font-semibold
                                        ${isOutOfStock ? "text-red-400" : isLowStock ? "text-amber-400" : "text-emerald-400"}`}
                                    >
                                        {product.stock} Units
                                    </p>

                                </div>


                                <div className="rounded-xl border border-white/10 bg-slate-950/20 p-4">

                                    <p className="text-xs text-slate-400">
                                        Added to Cart
                                    </p>

                                    <p className="mt-1.5 text-lg font-semibold text-sky-400">
                                        {cartQuantity} Units
                                    </p>

                                </div>

                            </div>


                            {/* Low Stock Warning */}
                            {isLowStock && (

                                <p className="rounded-xl border border-amber-400/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-300 sm:text-sm">
                                    Only {product.stock} units left in stock.
                                </p>

                            )}


                            {/* Action Buttons */}
                            {/* Action Buttons */}
                            <div className="flex items-center gap-3 border-t border-white/10 pt-5">

                                {/* Add to Cart */}
                                <button
                                    className="flex-1 cursor-pointer rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/10 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none"
                                    type="button"
                                    onClick={() => handleAddToCart(product)}
                                    disabled={isOutOfStock || isStockLimitReached}
                                >
                                    {isOutOfStock
                                        ? "Out of Stock"
                                        : isStockLimitReached
                                            ? "Stock Limit Reached"
                                            : "Add to Cart"
                                    }
                                </button>


                                {/* Cart Icon */}
                                <Link
                                    className="relative flex h-11 w-14 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-300 backdrop-blur-xl transition-all duration-200 hover:border-sky-400/40 hover:bg-sky-500/20 active:scale-95"
                                    to="/cart"
                                    aria-label={`View cart, ${totalQuantity} items`}
                                    title="View Cart"
                                >

                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={1.7}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M3 3h2l2.4 12h11.2L21 7H6M9 21a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z"
                                        />
                                    </svg>


                                    {/* Cart Quantity */}
                                    {totalQuantity > 0 && (
                                        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-slate-900 bg-sky-400 px-1 text-[10px] font-bold text-slate-950">
                                            {totalQuantity}
                                        </span>
                                    )}

                                </Link>

                            </div>

                        </div>

                    </div>


                    {/* Product Information */}
                    <div className={`${glassClass} p-5 sm:p-6`}>

                        <h2 className="mb-4 text-lg font-semibold text-slate-100">
                            Product Information
                        </h2>

                        <div className="divide-y divide-white/10">


                            {/* Product Name */}
                            <div className="grid grid-cols-2 gap-4 py-3 text-sm">

                                <span className="text-slate-400">
                                    Product Name
                                </span>

                                <span className="wrap-break-word text-right font-medium text-slate-200">
                                    {product.name}
                                </span>

                            </div>


                            {/* Category */}
                            <div className="grid grid-cols-2 gap-4 py-3 text-sm">

                                <span className="text-slate-400">
                                    Category
                                </span>

                                <span className="text-right font-medium text-slate-200">
                                    {product.category?.name || "Uncategorized"}
                                </span>

                            </div>


                            {/* Price */}
                            <div className="grid grid-cols-2 gap-4 py-3 text-sm">

                                <span className="text-slate-400">
                                    Price
                                </span>

                                <span className="text-right font-medium text-slate-200">
                                    {formatCurrency(product.price)}
                                </span>

                            </div>


                            {/* Available Stock */}
                            <div className="grid grid-cols-2 gap-4 py-3 text-sm">

                                <span className="text-slate-400">
                                    Available Stock
                                </span>

                                <span className="text-right font-medium text-slate-200">
                                    {product.stock} Units
                                </span>

                            </div>


                            {/* Availability */}
                            <div className="grid grid-cols-2 items-center gap-4 py-3 text-sm">

                                <span className="text-slate-400">
                                    Availability
                                </span>

                                <div className="flex justify-end">

                                    <span className={`rounded-full border px-3 py-1 text-xs font-medium ${stockClass}`}>
                                        {stockStatus}
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Back to Products */}
                    <Link
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-xl transition-all hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300"
                        to="/products"
                    >
                        <span>←</span>
                        Back to Products
                    </Link>

                </section>

            </main>

            <Footer />
        </>
    );
};

export default ProductDescription;