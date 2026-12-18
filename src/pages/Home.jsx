import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar.jsx";
import Loader from "../components/Loader.jsx";
import HomeProductCard from "../components/HomeProductCard.jsx";
import { useProduct } from "../hooks/useProduct.js";
import { useCategory } from "../hooks/useCategory.js";
import { useCart } from "../hooks/useCart.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { glassClass } from "../components/Styles.jsx";
import HomeBanner from "../components/HomeBanner.jsx";
import { CategoryImages } from "../components/CategoryImages.jsx";
import Footer from "../components/Footer.jsx";



// Category Order
const categoryOrder = [
    "Audio & Sound",
    "Smart Wearables",
    "Gaming Accessories",
    "Computer Accessories",
    "Mobile Accessories",
    "Smart Home & Lifestyle"
];

// Category Gradient Colors
const categoryColors = [
    "from-blue-500/20 to-sky-500/5 text-sky-300",
    "from-indigo-500/20 to-violet-500/5 text-indigo-300",
    "from-cyan-500/20 to-blue-500/5 text-cyan-300",
    "from-violet-500/20 to-indigo-500/5 text-violet-300",
    "from-teal-500/20 to-cyan-500/5 text-teal-300",
    "from-blue-500/20 to-indigo-500/5 text-blue-300"
];

// Store Features
const storeFeatures = [
    {
        number: "01",
        title: "Discover",
        description: "Explore products across our collection."
    },
    {
        number: "02",
        title: "Choose",
        description: "Find products that fit your lifestyle."
    },
    {
        number: "03",
        title: "Shop",
        description: "Add your favourites and place your order."
    }
];


const Home = () => {
    const { products, loading, error, fetchProducts } = useProduct();
    const { cartItems, handleAddToCart } = useCart();
    const [activeSlide, setActiveSlide] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isSpotlightPaused, setIsSpotlightPaused] = useState(false);
    const {
        categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useCategory();



    // Available Products
    const availableProducts = products.filter(
        (product) => product.stock > 0
    );


    // Featured Products for Hero Slider
    const featuredProducts = availableProducts.filter((product) =>
        product.imageUrl
    ).slice(0, 5);


    const featuredCount = featuredProducts.length;


    const featuredProduct = featuredCount > 0 ? featuredProducts[activeSlide % featuredCount] : null;


    // Latest Products
    const latestProducts = [...products].sort((a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    ).slice(0, 10);


    // Filter Products by Category
    const filteredProducts = selectedCategory ? products.filter((product) =>
        (product.category?._id || product.category) === selectedCategory
    ).slice(0, 10) : latestProducts;


    // Category Name
    const selectedCategoryName = categories.find(
        (category) => category._id === selectedCategory
    )?.name;


    // Automatically Change Featured Product
    useEffect(() => {
        if (featuredCount <= 1 || isSpotlightPaused) return;

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );
        if (motionPreference.matches) return;

        const interval = setInterval(() => {
            setActiveSlide((current) => (
                current + 1
            ) % featuredCount);
        }, 5000);

        return () => clearInterval(interval);

    }, [featuredCount, isSpotlightPaused]);


    // Previous Featured Product
    const previousSlide = () => {
        if (!featuredCount) return;

        setActiveSlide((current) => (
            current - 1 + featuredCount
        ) % featuredCount);
    };


    // Next Featured Product
    const nextSlide = () => {
        if (!featuredCount) return;

        setActiveSlide((current) => (
            current + 1
        ) % featuredCount);
    };


    // Smooth Scroll to Section
    const scrollToSection = (id) => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        document.getElementById(id)?.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });
    };


    // Handle Category Selection
    const handleCategorySelect = (categoryId) => {
        setSelectedCategory(categoryId);
        scrollToSection("home-products");
    };


    // Sort categories according to custom order
    const sortedCategories = [...categories].sort((a, b) => {

        const indexA = categoryOrder.indexOf(a.name);
        const indexB = categoryOrder.indexOf(b.name);

        return (
            (indexA === -1 ? Infinity : indexA) - (indexB === -1 ? Infinity : indexB)
        )
    });


    // Loading State
    if (loading) {
        return <Loader />;
    }


    return (
        <>
            <Navbar />

            <main className="relative isolate min-h-screen overflow-hidden text-slate-100">


                {/* ========================================
                    Animated Website Background
                ========================================= */}

                <div
                    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                    aria-hidden="true"
                >

                    <div className="home-aurora home-aurora-blue" />

                    <div className="home-aurora home-aurora-indigo" />

                    <div className="home-aurora home-aurora-cyan" />

                    <div className="home-background-grid absolute inset-0" />

                </div>


                {/* ========================================
                    BuyNext Premium Branding Banner
                ========================================= */}

                <HomeBanner scrollToSection={scrollToSection} />

                {/* ========================================
                    Main Hero Section
                ========================================= */}

                <section className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">

                    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">


                        {/* Hero Left Content */}
                        <div className="home-reveal relative z-10">


                            {/* Small Heading */}
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 backdrop-blur-xl">

                                <span className="relative flex h-2 w-2">

                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75 motion-reduce:animate-none" />

                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />

                                </span>

                                <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-300 sm:text-xs">
                                    Discover the next level of shopping
                                </span>

                            </div>


                            {/* Hero Heading */}
                            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl lg:text-7xl">

                                Shop smarter.

                                <br />

                                Live{" "}

                                <span className="home-gradient-text bg-linear-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                    better.
                                </span>

                            </h1>


                            {/* Hero Description */}
                            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 lg:text-lg">

                                Discover products that complement your lifestyle.
                                Explore our collection, find your favourites and
                                experience a new way to shop with{" "}

                                <span className="font-semibold text-slate-200">
                                    Buy
                                </span>

                                <span className="font-semibold text-sky-400">
                                    Next.
                                </span>

                            </p>


                            {/* Hero Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-3">

                                <Link
                                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30 active:scale-[0.98] sm:px-7"
                                    to="/products"
                                >
                                    Explore Products

                                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>

                                </Link>


                                <button
                                    type="button"
                                    onClick={() => scrollToSection("home-categories")}
                                    className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300 active:scale-[0.98]"
                                >
                                    Browse Categories
                                </button>

                            </div>



                            {/* Dynamic Store Statistics */}
                            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:gap-8">

                                <div>

                                    <p className="text-2xl font-bold text-slate-50 sm:text-3xl">
                                        {products.length}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                                        Products
                                    </p>

                                </div>


                                <div className="border-l border-white/10 pl-4 sm:pl-8">

                                    <p className="text-2xl font-bold text-sky-400 sm:text-3xl">
                                        {categoriesLoading
                                            ? "—"
                                            : categories.length}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                                        Categories
                                    </p>

                                </div>


                                <div className="border-l border-white/10 pl-4 sm:pl-8">

                                    <p className="text-2xl font-bold text-indigo-400 sm:text-3xl">
                                        {availableProducts.length}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                                        In Stock
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* ========================================
                            Hero Right - Product Showcase
                        ========================================= */}

                        <div
                            className="home-reveal-delayed relative flex min-h-105 items-center justify-center sm:min-h-125"
                            onMouseEnter={() => setIsSpotlightPaused(true)}
                            onMouseLeave={() => setIsSpotlightPaused(false)}
                            onFocusCapture={() => setIsSpotlightPaused(true)}
                            onBlurCapture={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) {
                                    setIsSpotlightPaused(false);
                                }
                            }}
                        >


                            {/* Background Glow */}
                            <div className="home-hero-glow pointer-events-none absolute h-64 w-64 rounded-full bg-blue-600/20 blur-[90px] sm:h-96 sm:w-96" />


                            {/* Animated Orbit Rings */}
                            <div className="home-orbit pointer-events-none absolute h-72 w-72 rounded-full border border-sky-400/15 sm:h-100 sm:w-100">

                                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_18px_#38bdf8]" />

                            </div>


                            <div className="home-orbit-reverse pointer-events-none absolute h-88 w-88 rounded-full border border-dashed border-indigo-400/20 sm:h-115 sm:w-115">

                                <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-indigo-400 shadow-[0_0_18px_#818cf8]" />

                            </div>



                            {/* Featured Product Card */}
                            {featuredProduct ? (

                                <div className="relative z-10 w-full max-w-85 sm:max-w-95">


                                    <Link
                                        className="home-spotlight-enter home-float group block overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br from-white/10 to-white/5 p-5 shadow-2xl shadow-blue-950/40 backdrop-blur-2xl transition-colors hover:border-sky-400/40 sm:p-6"
                                        key={featuredProduct._id}
                                        to={`/products/${featuredProduct._id}`}
                                    >


                                        {/* Spotlight Header */}
                                        <div className="flex items-center justify-between gap-2">

                                            <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-300 sm:text-xs">
                                                Collection Spotlight
                                            </span>

                                            <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                                                In Stock
                                            </span>

                                        </div>


                                        {/* Featured Image */}
                                        <div className="relative flex h-56 items-center justify-center sm:h-64">

                                            <div className="pointer-events-none absolute h-40 w-40 rounded-full bg-blue-500/20 blur-[65px]" />

                                            <img
                                                className="relative h-full w-full object-contain p-5 drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                                                src={featuredProduct.imageUrl}
                                                alt={featuredProduct.name}
                                            />

                                        </div>


                                        {/* Product Details */}
                                        <div className="border-t border-white/10 pt-4">

                                            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                                                {featuredProduct.category?.name ||
                                                    categories.find(
                                                        (category) =>
                                                            category._id === featuredProduct.category
                                                    )?.name ||
                                                    "Collection"}
                                            </p>

                                            <h2 className="mt-2 line-clamp-1 text-xl font-bold text-slate-50 sm:text-2xl">
                                                {featuredProduct.name}
                                            </h2>

                                            <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400 sm:text-sm">
                                                {featuredProduct.description}
                                            </p>


                                            <div className="mt-5 flex items-center justify-between gap-3">

                                                <span className="text-2xl font-bold text-slate-50 sm:text-3xl">
                                                    {formatCurrency(featuredProduct.price)}
                                                </span>

                                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-xl text-sky-300 transition-all group-hover:border-sky-400/40 group-hover:bg-sky-500/20">
                                                    ↗
                                                </span>

                                            </div>

                                        </div>

                                    </Link>



                                    {/* Slider Controls */}
                                    {featuredCount > 1 && (

                                        <div className="mt-7 flex items-center justify-center gap-4">

                                            <button
                                                type="button"
                                                onClick={previousSlide}
                                                aria-label="Previous featured product"
                                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300"
                                            >
                                                ←
                                            </button>


                                            <div className="flex items-center gap-2">

                                                {featuredProducts.map((product, index) => (

                                                    <button
                                                        key={product._id}
                                                        type="button"
                                                        aria-label={`Show featured product ${index + 1}`}
                                                        aria-pressed={activeSlide % featuredCount === index}
                                                        onClick={() => setActiveSlide(index)}

                                                        className={`h-2 cursor-pointer rounded-full transition-all duration-300
                                                        ${activeSlide % featuredCount === index
                                                                ? "w-7 bg-sky-400 shadow-lg shadow-sky-400/30"
                                                                : "w-2 bg-white/20 hover:bg-white/40"
                                                            }`}
                                                    />

                                                ))}

                                            </div>


                                            <button
                                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300"
                                                type="button"
                                                onClick={nextSlide}
                                                aria-label="Next featured product"
                                            >
                                                →
                                            </button>

                                        </div>

                                    )}

                                </div>

                            ) : (

                                /* Empty Spotlight */
                                <div className={`${glassClass} relative z-10 w-full max-w-sm p-10 text-center`}>

                                    <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                                        BuyNext Collection
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-slate-100">
                                        Something new awaits.
                                    </h2>

                                    <p className="mt-3 text-sm leading-6 text-slate-400">
                                        Explore our collection to discover available products.
                                    </p>

                                    <Link
                                        className="mt-6 inline-block text-sm font-medium text-sky-400 transition hover:text-sky-300"
                                        to="/products"
                                    >
                                        Browse Products →
                                    </Link>

                                </div>

                            )}

                        </div>

                    </div>

                </section>


                {/* ========================================
                    Store Features Section
                ========================================= */}

                <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl sm:grid-cols-3">

                        {storeFeatures.map((feature, index) => (

                            <div
                                key={feature.number}
                                className={`group flex items-center gap-4 p-5 transition-colors duration-300 hover:bg-white/5 sm:p-6
                                ${index !== 0
                                        ? "border-t border-white/10 sm:border-l sm:border-t-0"
                                        : ""
                                    }`}
                            >

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-linear-to-br from-blue-500/15 to-indigo-500/10 text-sm font-bold text-sky-300 transition-transform duration-300 group-hover:scale-110">

                                    {feature.number}

                                </div>


                                <div>

                                    <h3 className="text-sm font-semibold text-slate-100">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-1 text-xs leading-5 text-slate-400">
                                        {feature.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>


                {/* ========================================
                    Shop By Category
                ========================================= */}

                <section
                    className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20"
                    id="home-categories"
                >


                    {/* Section Header */}
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

                        <div>

                            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                                Find Your Favourites
                            </p>

                            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
                                Shop by category
                            </h2>

                            <p className="mt-2 text-sm text-slate-400">
                                Explore collections that match your interests.
                            </p>

                        </div>


                        <Link
                            className="group inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition hover:text-sky-300"
                            to="/products"
                        >
                            All Products

                            <span className="transition-transform group-hover:translate-x-1">
                                →
                            </span>

                        </Link>

                    </div>


                    {/* Category Loading */}
                    {categoriesLoading && (

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

                            {Array.from({ length: 6 }).map((_, index) => (

                                <div
                                    className="h-36 animate-pulse rounded-2xl border border-white/10 bg-white/5 motion-reduce:animate-none"
                                    key={index}
                                />

                            ))}

                        </div>

                    )}


                    {/* Category Error */}
                    {categoriesError && (

                        <p className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-400">
                            {categoriesError}
                        </p>

                    )}


                    {/* Category Grid */}
                    {!categoriesLoading && (

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">

                            {sortedCategories.map((category, index) => {

                                const categoryProducts = products.filter((product) => (
                                    product.category?._id || product.category
                                ) === category._id);


                                // const categoryImage = categoryProducts.find((product) =>
                                //     product.imageUrl
                                // )?.imageUrl;


                                const categoryImage = CategoryImages[category.name] || categoryProducts.find((product) =>
                                    product.imageUrl
                                )?.imageUrl;


                                const isSelected = selectedCategory === category._id;


                                return (

                                    <button
                                        key={category._id}
                                        type="button"
                                        onClick={() => handleCategorySelect(category._id)}
                                        aria-pressed={isSelected}
                                        className={`group relative isolate h-36 min-w-0 cursor-pointer overflow-hidden rounded-2xl border text-left shadow-lg backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/40 sm:h-40
                                            ${isSelected
                                                ? "border-sky-400/60 ring-2 ring-sky-400/20"
                                                : "border-white/10 hover:border-sky-400/40"
                                            }`}
                                    >

                                        {/* Background Glow */}
                                        <div
                                            className={`absolute inset-0 bg-linear-to-br ${categoryColors[index % categoryColors.length]}`}
                                        />


                                        {/* Category Background Image */}
                                        {categoryImage ? (

                                            <img
                                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                                                src={categoryImage}
                                                alt=""
                                                loading="lazy"
                                            />

                                        ) : (

                                            <div className="absolute inset-0 flex items-center justify-center">

                                                <span className="text-5xl font-bold text-white/20">

                                                    {category.name?.charAt(0).toUpperCase()}

                                                </span>

                                            </div>

                                        )}


                                        {/* Dark Gradient Overlay */}
                                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/30 to-transparent" />


                                        {/* Hover Overlay */}
                                        <div className="pointer-events-none absolute inset-0 bg-blue-500/0 transition-colors duration-500 group-hover:bg-blue-500/10" />


                                        {/* Selected Category Indicator */}
                                        {isSelected && (

                                            <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />

                                        )}


                                        {/* Category Information */}
                                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">

                                            <h3 className="text-sm font-semibold leading-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-300">

                                                {category.name}

                                            </h3>


                                            <div className="mt-1.5 flex items-center justify-between gap-2">

                                                <p className="text-xs text-slate-300">

                                                    {categoryProducts.length} Products

                                                </p>


                                                <span className="text-base text-sky-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">

                                                    ↗

                                                </span>

                                            </div>

                                        </div>


                                        {/* Animated Bottom Border */}
                                        <div className={`absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-sky-400 to-transparent transition-opacity duration-500
                                            ${isSelected
                                                ? "opacity-100"
                                                : "opacity-0 group-hover:opacity-100"
                                            }`}
                                        />

                                    </button>

                                );

                            })}

                        </div>

                    )}


                    {/* Empty Categories */}
                    {!categoriesLoading && !categoriesError && categories.length === 0 && (

                        <div className={`${glassClass} p-8 text-center text-sm text-slate-400`}>
                            Categories will appear here once they are added.
                        </div>

                    )}

                </section>



                {/* ========================================
                    New Arrivals / Filtered Products
                ========================================= */}

                <section
                    id="home-products"
                    className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20"
                >


                    {/* Section Header */}
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

                        <div>

                            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                                Explore The Collection
                            </p>

                            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
                                {selectedCategory
                                    ? selectedCategoryName || "Category Products"
                                    : "New arrivals"}
                            </h2>

                            <p className="mt-2 text-sm text-slate-400">
                                {selectedCategory
                                    ? `Explore products from ${selectedCategoryName || "this category"}.`
                                    : "Discover the latest additions to our store."}
                            </p>

                        </div>


                        <Link
                            to="/products"
                            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-xl transition-all hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300"
                        >
                            View All Products

                            <span className="transition-transform group-hover:translate-x-1">
                                →
                            </span>

                        </Link>

                    </div>



                    {/* Category Filter Buttons */}
                    <div className="mb-6 flex flex-wrap gap-2">

                        <button
                            type="button"
                            onClick={() => setSelectedCategory("")}
                            aria-pressed={!selectedCategory}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm
                            ${!selectedCategory
                                    ? "border-sky-400/30 bg-sky-500/10 text-sky-300"
                                    : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                                }`}
                        >
                            All Products
                        </button>


                        {categories.map((category) => (

                            <button
                                key={category._id}
                                type="button"
                                aria-pressed={selectedCategory === category._id}
                                onClick={() => setSelectedCategory(category._id)}
                                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm
                                ${selectedCategory === category._id
                                        ? "border-sky-400/30 bg-sky-500/10 text-sky-300"
                                        : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                                    }`}
                            >
                                {category.name}
                            </button>

                        ))}

                    </div>


                    {/* Product Error */}
                    {error && (

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/20 bg-red-500/10 p-4">

                            <p className="text-sm text-red-400">
                                {error}
                            </p>

                            <button
                                className="cursor-pointer text-sm font-medium text-sky-400 hover:text-sky-300"
                                type="button"
                                onClick={fetchProducts}
                            >
                                Try Again
                            </button>

                        </div>

                    )}



                    {/* Empty Products */}
                    {!error && filteredProducts.length === 0 && (

                        <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-12 text-center">

                            <h3 className="text-lg font-semibold text-slate-200">
                                No products found
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                Products will appear here once they are available.
                            </p>

                            {selectedCategory && (

                                <button
                                    className="mt-4 cursor-pointer text-sm font-medium text-sky-400 hover:text-sky-300"
                                    type="button"
                                    onClick={() => setSelectedCategory("")}
                                >
                                    Show All Products
                                </button>

                            )}

                        </div>

                    )}



                    {/* Product Grid */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">

                        {filteredProducts.map((product) => (

                            <HomeProductCard
                                key={product._id}
                                product={product}
                                categories={categories}
                                cartItems={cartItems}
                                handleAddToCart={handleAddToCart}
                            />

                        ))}

                    </div>

                </section>



                {/* ========================================
                    Bottom Call To Action Banner
                ========================================= */}

                <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">

                    <div className="relative isolate overflow-hidden rounded-3xl border border-blue-400/20 bg-linear-to-br from-blue-600/15 via-slate-900/40 to-indigo-600/15 px-6 py-14 text-center shadow-2xl shadow-blue-950/20 backdrop-blur-xl sm:px-12 sm:py-20">


                        {/* Banner Glow */}
                        <div className="home-banner-glow pointer-events-none absolute -left-20 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />

                        <div className="home-banner-glow pointer-events-none absolute -bottom-24 -right-20 -z-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-[90px]" />

                        <div className="home-background-grid pointer-events-none absolute inset-0 -z-10 opacity-50" />


                        {/* Banner Content */}
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
                            Discover More With BuyNext
                        </p>

                        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">

                            Your next favourite is{" "}

                            <span className="bg-linear-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                waiting for you.
                            </span>

                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                            Explore our complete collection and discover products
                            that make your everyday life a little better.
                        </p>

                        <Link
                            to="/products"
                            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:from-blue-500 hover:to-indigo-500"
                        >
                            Start Shopping

                            <span className="text-lg transition-transform group-hover:translate-x-1">
                                →
                            </span>

                        </Link>

                    </div>

                </section>

            </main>


            
            {/* ========================================
                Footer
            ========================================= */}
        
            <Footer/>
        </>
    );
};

export default Home;