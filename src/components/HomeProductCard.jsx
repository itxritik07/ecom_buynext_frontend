import { Link } from "react-router";
import { formatCurrency } from "../utils/formatCurrency.js";


const HomeProductCard = ({ product, categories, cartItems, handleAddToCar }) => {

    const cartItem = cartItems.find(
        (item) => item._id === product._id
    );

    const cartQuantity = cartItem?.quantity || 0;

    const isOutOfStock = product.stock <= 0;

    const isLowStock =
        product.stock > 0 && product.stock <= 5;

    const isStockLimitReached =
        cartQuantity >= product.stock;


    const categoryName =
        product.category?.name ||
        categories.find(
            (category) => category._id === product.category
        )?.name ||
        "Uncategorized";


    return (
        <article className="group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/30 hover:bg-white/[0.07] hover:shadow-xl hover:shadow-blue-950/40">


            {/* Product Image */}
            <div className="relative flex h-36 shrink-0 items-center justify-center overflow-hidden border-b border-white/10 bg-slate-950/20 sm:h-40 lg:h-44">


                {/* Image Background Glow */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-blue-500/10 via-transparent to-indigo-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />


                {product.imageUrl ? (

                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        loading="lazy"
                        className="relative h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                    />

                ) : (

                    <p className="text-xs text-slate-500">
                        No image available
                    </p>

                )}


                {/* Stock Badge */}
                <span
                    className={`absolute right-2 top-2 rounded-full border bg-slate-950/80 px-2.5 py-1 text-[10px] font-medium backdrop-blur-xl
                    ${isOutOfStock
                            ? "border-red-400/20 text-red-400"
                            : isLowStock
                                ? "border-amber-400/20 text-amber-400"
                                : "border-emerald-400/20 text-emerald-400"
                        }`}
                >
                    {isOutOfStock
                        ? "Out of stock"
                        : isLowStock
                            ? "Low stock"
                            : "In stock"}
                </span>

            </div>


            {/* Product Information */}
            <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">


                {/* Category */}
                <p className="truncate text-[10px] font-semibold uppercase tracking-widest text-sky-400">
                    {categoryName}
                </p>


                {/* Product Name */}
                <h3
                    className="line-clamp-1 text-sm font-semibold text-slate-100 transition-colors group-hover:text-sky-400 sm:text-base"
                    title={product.name}
                >
                    <Link
                        to={`/products/${product._id}`}
                        className="after:absolute after:inset-0 after:z-10"
                    >
                        {product.name}
                    </Link>
                </h3>


                {/* Description */}
                <p className="line-clamp-2 min-h-8 text-xs leading-4 text-slate-400">
                    {product.description}
                </p>


                {/* Price and Stock */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-1 pt-2">

                    <span className="text-base font-bold tracking-tight text-slate-50 sm:text-lg">
                        {formatCurrency(product.price)}
                    </span>

                    <span className="text-[10px] text-slate-400 sm:text-xs">
                        Stock: {product.stock}
                    </span>

                </div>


                {/* Add to Cart */}
                <div className="relative z-20 mt-1 border-t border-white/10 pt-3">

                    <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        disabled={isOutOfStock || isStockLimitReached}
                        className="w-full cursor-pointer rounded-lg bg-linear-to-r from-blue-600 to-indigo-600 px-2 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/10 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none sm:text-sm"
                    >
                        {isOutOfStock
                            ? "Out of Stock"
                            : isStockLimitReached
                                ? "Stock Limit Reached"
                                : cartQuantity > 0
                                    ? `Add to Cart (${cartQuantity})`
                                    : "Add to Cart"}
                    </button>

                </div>

            </div>

        </article>
    );
};

export default HomeProductCard;