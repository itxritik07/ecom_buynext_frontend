import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Dropdown from "../components/Dropdown.jsx";
import { useProduct } from "../hooks/useProduct.js";
import { useCart } from "../hooks/useCart.js";
import { useCategory } from "../hooks/useCategory.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { glassClass, inputClass } from "../components/Styles.jsx";
import { Link } from "react-router";
import Loader from "../components/Loader.jsx"
import Footer from "../components/Footer.jsx"


const Products = () => {
    const { products, loading, error } = useProduct();
    const { cartItems, handleAddToCart } = useCart();
    const [selectedCategory, setSelectedCategory] = useState("");
    const [search, setSearch] = useState("");
    const {
        categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useCategory();


    // Category Dropdown Options
    const categoryOptions = [
        { value: "", label: categoriesLoading ? "Loading categories..." : "All Categories" },
        ...categories.map((category) => ({
            value: category._id,
            label: category.name
        }))
    ];


    // Search and Filter Products
    const filteredProducts = products.filter((product) => {

        const query = search.toLowerCase().trim();

        const matchesSearch =
            product.name?.toLowerCase().includes(query) ||
            product.description?.toLowerCase().includes(query);

        const matchesCategory =
            !selectedCategory ||
            (product.category?._id || product.category) === selectedCategory;

        return matchesSearch && matchesCategory;
    });


    // Clear Filters
    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("");
    };


    // Loading State
    if (loading) {
        return (
            <Loader />
        );
    }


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
                            Explore Products
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Discover products from our collection.
                        </p>

                    </div>


                    {/* Product Filters */}
                    <div className={`${glassClass} relative z-30 overflow-visible space-y-4 p-4 sm:p-5`}>

                        <div className="flex flex-wrap items-center justify-between gap-3">

                            <div>

                                <h2 className="text-lg font-semibold text-slate-100">
                                    Browse Products
                                </h2>

                                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                                    Showing {filteredProducts.length} of {products.length} products
                                </p>

                            </div>

                            {(search || selectedCategory) && (
                                <button
                                    className="cursor-pointer text-sm font-medium text-sky-400 transition hover:text-sky-300"
                                    type="button"
                                    onClick={clearFilters}
                                >
                                    Clear Filters
                                </button>
                            )}

                        </div>


                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Search Products */}
                            <input
                                className={inputClass}
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                aria-label="Search products"
                            />


                            {/* Category Filter */}
                            <Dropdown
                                options={categoryOptions}
                                value={selectedCategory}
                                onChange={setSelectedCategory}
                                disabled={categoriesLoading}
                                ariaLabel="Filter by category"
                            />

                        </div>

                    </div>


                    {/* Category Error */}
                    {categoriesError && (
                        <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {categoriesError}
                        </p>
                    )}


                    {/* Product Error */}
                    {error && (
                        <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {error}
                        </p>
                    )}


                    {/* Empty State */}
                    {filteredProducts.length === 0 && !error && (

                        <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-14 text-center">

                            <h2 className="text-lg font-semibold text-slate-200">
                                No products found
                            </h2>

                            <p className="mt-2 text-sm text-slate-400">
                                {search || selectedCategory ? "Try changing your search or category." : "Products will appear here once they are added."}
                            </p>

                            {(search || selectedCategory) && (
                                <button
                                    className="mt-4 cursor-pointer text-sm font-medium text-sky-400 hover:text-sky-300"
                                    type="button"
                                    onClick={clearFilters}
                                >
                                    Clear Filters
                                </button>
                            )}

                        </div>

                    )}


                    {/* Product Grid */}
                    <div className="relative z-0 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">

                        {filteredProducts.map((product) => {

                            const cartItem = cartItems.find(
                                (item) => item._id === product._id
                            );

                            const cartQuantity = cartItem?.quantity || 0;

                            const isOutOfStock = product.stock <= 0;

                            const isLowStock =
                                product.stock > 0 && product.stock <= 5;

                            const isStockLimitReached =
                                cartQuantity >= product.stock;


                            return (

                                <article
                                    className="relative cursor-pointer group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg shadow-black/10 transition-all duration-300 hover:border-blue-400/30 hover:shadow-blue-950/30"
                                    key={product._id}
                                >

                                    {/* Product Image */}
                                    <div className="relative h-32 shrink-0 overflow-hidden border-b border-white/10 bg-slate-950/20 sm:h-36 lg:h-40">

                                        {product.imageUrl ? (

                                            <img
                                                className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                                                src={product.imageUrl}
                                                alt={product.name}
                                                loading="lazy"
                                            />

                                        ) : (

                                            <div className="flex h-full items-center justify-center px-2 text-center text-xs text-slate-500">
                                                No image available
                                            </div>

                                        )}


                                        {/* Stock Badge */}
                                        <span
                                            className={`absolute right-2 top-2 rounded-full border bg-slate-950/80 px-2 py-1 text-[10px] font-medium backdrop-blur-xl sm:text-xs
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
                                                    : "In stock"
                                            }
                                        </span>

                                    </div>


                                    {/* Product Details */}
                                    <div className="flex flex-1 flex-col gap-1.5 p-3">

                                        {/* Category */}
                                        <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-sky-400 sm:text-xs">
                                            {product.category?.name ||
                                                categories.find((category) =>
                                                    category._id === product.category
                                                )?.name || "Uncategorized"
                                            }
                                        </p>


                                        {/* Product Name */}
                                        <h2
                                            className="line-clamp-1 wrap-break-word text-sm font-semibold text-slate-100 transition group-hover:text-sky-400 sm:text-base"
                                            title={product.name}
                                        >
                                            <Link
                                                className="after:absolute after:inset-0 after:z-10"
                                                to={`/products/${product._id}`}
                                            >
                                                {product.name}
                                            </Link>
                                        </h2>


                                        {/* Product Description */}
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
                                        <div className="relative z-20 mt-1 border-t border-white/10 pt-2.5">

                                            <button
                                                className="w-full cursor-pointer rounded-lg bg-linear-to-r from-blue-600 to-indigo-600 px-2 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/10 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none sm:text-sm"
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

                                        </div>

                                    </div>

                                </article>

                            );
                        })}

                    </div>

                </section>

            </main>

            {/* ========================================
                Footer
            ========================================= */}

            <Footer />
        </>
    );
};

export default Products;