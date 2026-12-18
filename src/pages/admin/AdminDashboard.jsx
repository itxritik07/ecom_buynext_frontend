import { useState } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";


const navItems = [
    { label: "Products", path: "/admin/products" },
    { label: "Orders", path: "/admin/orders" },
    { label: "Users", path: "/admin/users" },
    { label: "Categories", path: "/admin/categories" }
];


const AdminDashboard = () => {
    const { user, handleLogout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const currentPage = navItems.find(
        (item) => location.pathname.startsWith(item.path)
    )?.label || "Dashboard";


    return (
        <div className="flex h-dvh overflow-hidden text-slate-100">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-white/10 bg-slate-950/90 backdrop-blur-xl shadow-xl shadow-black/20 transition-transform duration-300 lg:static lg:translate-x-0 lg:bg-slate-950/40
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >

                {/* Sidebar Header */}
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

                    <div>
                        <Link
                            to="/"
                            className="text-2xl font-bold tracking-tight"
                        >
                            <span className="text-slate-50">Buy</span>
                            <span className="bg-linear-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Next
                            </span>
                        </Link>

                        <p className="mt-1 text-xs font-medium tracking-widest text-slate-400 uppercase">
                            Admin Panel
                        </p>
                    </div>

                    <button
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-300 hover:bg-white/10 lg:hidden cursor-pointer"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close menu"
                    >
                        ✕
                    </button>

                </div>


                {/* Admin Profile */}
                <div className="p-4">

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-lg font-semibold text-sky-300">
                            {user?.username?.charAt(0).toUpperCase() || "A"}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-100">
                                {user?.username || "Admin"}
                            </p>

                            <p className="mt-1 text-xs text-sky-400">
                                Administrator
                            </p>
                        </div>

                    </div>

                </div>


                {/* Navigation */}
                <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-3">

                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Management
                    </p>

                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                `block rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? "border-blue-400/20 bg-linear-to-r from-blue-600/25 to-indigo-600/15 text-sky-300 shadow-lg shadow-blue-950/20"
                                    : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-slate-100"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                </nav>


                {/* Bottom Buttons */}
                <div className="space-y-3 border-t border-white/10 p-4">

                    <Link
                        to="/"
                        className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        ← Back to Store
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="w-full rounded-xl border border-red-400/20 bg-red-500/5 px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/15 cursor-pointer"
                    >
                        Logout
                    </button>

                </div>

            </aside>


            {/* Main Section */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-white/5 px-4 py-4 backdrop-blur-xl sm:px-6">

                    <div className="flex min-w-0 items-center gap-4">

                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-slate-200 hover:bg-white/10 lg:hidden cursor-pointer"
                            aria-label="Open menu"
                            aria-expanded={sidebarOpen}
                        >
                            <svg
                                className="h-5 w-5"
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
                        </button>

                        <div className="min-w-0">
                            <p className="text-xs text-slate-400">
                                Admin Dashboard
                            </p>

                            <h2 className="truncate text-lg font-semibold text-slate-100">
                                {currentPage}
                            </h2>
                        </div>

                    </div>

                    <div className="hidden items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 sm:flex">
                        <span className="h-2 w-2 rounded-full bg-sky-400" />

                        <span className="text-xs font-medium text-sky-300">
                            Admin Workspace
                        </span>
                    </div>

                </header>


                {/* Dynamic Page Content */}
                <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 xl:p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default AdminDashboard;