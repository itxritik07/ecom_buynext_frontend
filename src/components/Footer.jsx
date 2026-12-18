import { Link } from "react-router";


// Payment Methods
const paymentMethods = ["UPI", "Visa", "Mastercard", "NetBanking"];


const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-slate-950/40 backdrop-blur-xl">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Footer Main Content */}
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                    {/* Brand */}
                    <div>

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

                        <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                            Your one-stop destination for electronics,
                            books, tactical gear, footwear, appliances
                            and tools.
                        </p>

                        <p className="mt-3 text-sm font-medium text-sky-400">
                            Shop smarter. Live better.
                        </p>

                    </div>


                    {/* Contact Support */}
                    <div className="sm:text-right">

                        <p className="mb-2 text-sm text-slate-400">
                            Need assistance?
                        </p>

                        <Link
                            to="/contact-support"
                            className="text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
                        >
                            Contact Support →
                        </Link>

                    </div>

                </div>


                {/* Footer Bottom */}
                <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 lg:flex-row">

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
                                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300"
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