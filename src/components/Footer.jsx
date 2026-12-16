import { Link } from "react-router";


// Footer links
const footerLinks = [
    {
        title: "Shop",
        links: [
            { label: "All Products", path: "/products" },
            { label: "Electronics", path: "/products?category=Electronics" },
            { label: "Books", path: "/products?category=Books" },
            { label: "Tactical Gear", path: "/products?category=Tactical%20Gear" },
            { label: "Footwear", path: "/products?category=Footwear" },
            { label: "Appliances", path: "/products?category=Appliances" },
            { label: "Tools", path: "/products?category=Tools" }
        ]
    },
    {
        title: "Account",
        links: [
            { label: "Login", path: "/login" },
            { label: "Sign Up", path: "/register" },
            { label: "My Cart", path: "/cart" },
            { label: "My Orders", path: "/my-orders" },
            { label: "Checkout", path: "/checkout" }
        ]
    },
    {
        title: "Support",
        links: [
            { label: "Help Center", path: "/help-center" },
            { label: "Returns & Refunds", path: "/returns-refunds" },
            { label: "Shipping Policy", path: "/shipping-policy" },
            { label: "Privacy Policy", path: "/privacy-policy" },
            { label: "Terms of Service", path: "/terms-of-service" }
        ]
    }
];


// Payment methods
const paymentMethods = ["UPI", "Visa", "Mastercard", "NetBanking"];


const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-slate-950/40 backdrop-blur-xl">

            <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8">

                {/* Footer Main Content */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-12">

                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1">

                        <Link
                            to="/"
                            className="text-3xl font-extrabold tracking-tight"
                        >
                            <span className="text-slate-50">
                                Buy
                            </span>

                            <span className="bg-linear-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Next
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
                            Your one-stop destination for electronics,
                            books, tactical gear, footwear, appliances
                            and tools.
                        </p>

                        <p className="mt-4 text-sm font-medium text-sky-400">
                            Shop smarter. Live better.
                        </p>

                    </div>


                    {/* Footer Links */}
                    {footerLinks.map((section) => (
                        <div key={section.title}>

                            <h3 className="mb-5 text-sm font-semibold text-slate-100">
                                {section.title}
                            </h3>

                            <ul className="space-y-3">

                                {section.links.map((link) => (
                                    <li key={link.label}>

                                        <Link
                                            to={link.path}
                                            className="inline-block text-sm text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-sky-400"
                                        >
                                            {link.label}
                                        </Link>

                                    </li>
                                ))}

                            </ul>


                            {/* Support Email */}
                            {section.title === "Support" && (
                                <div className="mt-6 border-t border-white/10 pt-4">

                                    <p className="mb-2 text-xs text-slate-500">
                                        Need assistance?
                                    </p>

                                    <Link
                                        to="/help-center"
                                        className="text-sm text-sky-400 transition hover:text-sky-300"
                                    >
                                        Contact Support →
                                    </Link>

                                </div>
                            )}

                        </div>
                    ))}

                </div>


                {/* Footer Bottom */}
                <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 lg:flex-row">

                    {/* Copyright */}
                    <p className="text-center text-xs text-slate-500">
                        © {new Date().getFullYear()} BuyNext.
                        All rights reserved.
                    </p>


                    {/* Payment Methods */}
                    <div className="flex flex-wrap items-center justify-center gap-2">

                        <span className="mr-1 text-xs text-slate-500">
                            Payment methods
                        </span>

                        {paymentMethods.map((method) => (
                            <span
                                key={method}
                                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md"
                            >
                                {method}
                            </span>
                        ))}

                    </div>


                    {/* Made in India */}
                    <p className="text-xs text-slate-500">
                        Made with ❤️ in India
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;