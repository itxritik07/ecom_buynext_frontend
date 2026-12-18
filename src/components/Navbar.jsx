import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useCart } from "../hooks/useCart.js";


const Navbar = () => {
    const { user, handleLogout, isAuthenticated, isAdmin } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { pathname } = useLocation();
    const { totalQuantity } = useCart();


    // Navigation Items
    const navItems = [
        { label: "Home", path: "/" },
        { label: "Products", path: "/products" },
        { label: "My Orders", path: "/my-orders" },

        ...(isAdmin
            ? [{ label: "Admin Dashboard", path: "/admin/products" }]
            : [])
    ];


    // Desktop Navigation Styling
    const desktopNavClass = (isActive) =>
        `text-sm font-medium whitespace-nowrap transition-all duration-200 
        ${isActive
            ? "text-sky-400"
            : "text-slate-200 hover:text-sky-400"
        }`;


    // Mobile Navigation Styling
    const mobileNavClass = (isActive) =>
        `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
        ${isActive
            ? "bg-sky-500/10 text-sky-400"
            : "text-slate-200 hover:bg-white/5 hover:text-sky-400"
        }`;


    // Cart Button Styling
    const cartButtonClass = (isActive) =>
        `rounded-xl border font-medium transition-all duration-200
        ${isActive
            ? "border-sky-400/30 bg-sky-500/10 text-sky-400"
            : "border-white/10 bg-white/5 text-slate-200 hover:bg-blue-500/10 hover:border-blue-400/30 hover:text-sky-400"
        }`;


    // Keep Admin Dashboard active on all admin pages
    const isNavActive = (path, isActive) => {

        if (path === "/admin/products") {
            return pathname === "/admin" || pathname.startsWith("/admin/")
        }

        return isActive
    };


    // Close Mobile Menu
    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };


    return (
        <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-background/40 shadow-2xl shadow-black/50 backdrop-blur-3xl">


            {/* Navbar Container */}
            <div className="max-w-10xl mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">


                {/* Left - Logo and Navigation */}
                <div className="flex items-center gap-6 xl:gap-10">


                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMobileMenu}
                        className="shrink-0 whitespace-nowrap text-2xl font-bold tracking-tight sm:text-3xl lg:text-2xl "
                    >
                        <span className="text-slate-50 ">
                            Buy
                        </span>

                        <span className="bg-linear-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            Next
                        </span>

                    </Link>


                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-5 lg:flex xl:gap-8">

                        {navItems.map((item) => (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) =>
                                    desktopNavClass(isNavActive(item.path, isActive))
                                }
                            >
                                {item.label}
                            </NavLink>

                        ))}

                    </div>

                </div>


                {/* Right - Desktop Authentication */}
                <div className="hidden shrink-0 items-center gap-3 lg:flex">

                    {isAuthenticated ? (

                        <>

                            {/* Username */}
                            <span className="hidden max-w-40 truncate text-sm text-slate-400 xl:block">

                                Welcome,{" "}

                                <span className="font-medium text-slate-200">
                                    {user?.username}
                                </span>

                                {isAdmin && (
                                    <span className="text-sky-400">
                                        {" "}(Admin)
                                    </span>
                                )}

                            </span>


                            {/* Cart Button */}
                            <NavLink
                                to="/cart"
                                aria-label={`Shopping cart, ${totalQuantity} items`}
                                title="Shopping Cart"
                                className={({ isActive }) =>
                                    `relative inline-flex h-10 w-10 shrink-0 items-center justify-center backdrop-blur-xl active:scale-95 ${cartButtonClass(isActive)}`
                                }                            >

                                {/* Cart Icon */}
                                <svg
                                    className="h-5 w-5"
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


                                {/* Cart Quantity Badge */}
                                {totalQuantity > 0 && (
                                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-slate-900 bg-sky-400 px-1 text-[10px] font-bold text-slate-950">
                                        {totalQuantity}
                                    </span>
                                )}

                            </NavLink>


                            {/* Logout Button */}
                            <button
                                className="cursor-pointer rounded-xl border border-red-400/20 bg-red-500/5 px-4 py-2 text-sm font-medium text-red-400 transition-all duration-200 hover:border-red-400/40 hover:bg-red-500/15 hover:text-red-300 active:scale-95"
                                type="button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <>

                            {/* Login Button */}
                            <NavLink
                                to="/login"
                                className={({ isActive }) =>
                                    `rounded-xl border px-5 py-2 text-sm font-medium transition-all duration-200
                                    ${isActive
                                        ? "border-sky-400/30 bg-sky-500/10 text-sky-400"
                                        : "border-white/10 bg-white/5 text-slate-200 hover:border-sky-400/30 hover:bg-white/10 hover:text-sky-400"
                                    }`
                                }
                            >
                                Login
                            </NavLink>


                            {/* Sign Up Button */}
                            <NavLink
                                to="/register"
                                className={({ isActive }) =>
                                    `whitespace-nowrap rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 active:scale-95
                                    ${isActive
                                        ? "ring-2 ring-sky-400/40"
                                        : ""
                                    }`
                                }
                            >
                                Sign Up
                            </NavLink>

                        </>

                    )}

                </div>


                {/* Mobile and Tablet Actions */}
                <div className="flex items-center gap-3 lg:hidden">


                    {/* Mobile Cart */}
                    {isAuthenticated && (

                        <NavLink
                            to="/cart"
                            aria-label={`Shopping cart, ${totalQuantity} items`}
                            title="Shopping Cart"
                            onClick={closeMobileMenu}
                            className={({ isActive }) =>
                                `relative flex h-10 w-10 shrink-0 items-center justify-center ${cartButtonClass(isActive)}`
                            }
                        >

                            {/* Cart Icon */}
                            <svg
                                className="h-5 w-5"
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


                            {/* Cart Quantity Badge */}
                            {totalQuantity > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-slate-900 bg-sky-400 px-1 text-[10px] font-bold text-slate-950">
                                    {totalQuantity}
                                </span>
                            )}

                        </NavLink>

                    )}


                    {/* Hamburger Button */}
                    <button
                        type="button"
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={`cursor-pointer rounded-xl border p-2 transition-all duration-200
                            ${mobileMenuOpen
                                ? "border-sky-400/30 bg-sky-500/10 text-sky-400"
                                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-sky-400"
                            }`}
                    >

                        {mobileMenuOpen ? (

                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>

                        ) : (

                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>

                        )}

                    </button>

                </div>

            </div>


            {/* Mobile Navigation */}
            {mobileMenuOpen && (

                <div
                    className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-slate-950/80 backdrop-blur-xl lg:hidden"
                    id="mobile-navigation"
                >

                    <div className="flex flex-col gap-2 px-4 py-5 sm:px-6">


                        {/* User Information */}
                        {isAuthenticated && (

                            <div className="mb-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">

                                <p className="text-xs text-slate-400">
                                    Welcome back
                                </p>

                                <p className="mt-1 break-all font-semibold text-slate-100">

                                    {user?.username}

                                    {isAdmin && (
                                        <span className="ml-2 text-xs text-sky-400">
                                            (Admin)
                                        </span>
                                    )}

                                </p>

                            </div>

                        )}


                        {/* Mobile Navigation Links */}
                        {navItems.map((item) => (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    mobileNavClass(
                                        isNavActive(item.path, isActive)
                                    )
                                }
                            >
                                {item.label}
                            </NavLink>

                        ))}


                        {/* Mobile Authentication */}
                        <div className="mt-3 border-t border-white/10 pt-4">

                            {isAuthenticated ? (

                                <div className="flex flex-col gap-3">


                                    {/*  */}


                                    {/* Logout Button */}
                                    <button
                                        className="w-full cursor-pointer rounded-xl border border-red-400/20 bg-red-500/5 py-3 text-sm font-medium text-red-400 transition-all duration-200 hover:border-red-400/40 hover:bg-red-500/15 hover:text-red-300"
                                        type="button"
                                        onClick={() => {
                                            closeMobileMenu();
                                            handleLogout();
                                        }}
                                    >
                                        Logout
                                    </button>

                                </div>

                            ) : (

                                <div className="grid grid-cols-2 gap-3">


                                    {/* Login Button */}
                                    <NavLink
                                        to="/login"
                                        onClick={closeMobileMenu}
                                        className={({ isActive }) =>
                                            `rounded-xl border py-3 text-center text-sm font-medium transition-all duration-200
                                            ${isActive
                                                ? "border-sky-400/30 bg-sky-500/10 text-sky-400"
                                                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-sky-400"
                                            }`
                                        }
                                    >
                                        Login
                                    </NavLink>


                                    {/* Sign Up Button */}
                                    <NavLink
                                        to="/register"
                                        onClick={closeMobileMenu}
                                        className={({ isActive }) =>
                                            `rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500
                                            ${isActive
                                                ? "ring-2 ring-sky-400/40"
                                                : ""
                                            }`
                                        }
                                    >
                                        Sign Up
                                    </NavLink>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            )}

        </nav>
    );
};

export default Navbar;