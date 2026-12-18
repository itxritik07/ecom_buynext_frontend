import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const ContactSupport = () => {

    const supportEmail = "support@buynext.com";

    return (
        <>
            <Navbar />

            <main className="flex min-h-screen items-center justify-center px-4 py-12">

                <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-xl shadow-black/20 backdrop-blur-xl sm:p-8">

                    {/* Email Icon */}
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">

                        <svg
                            className="h-7 w-7"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="m3 7 9 6 9-6" />
                        </svg>

                    </div>


                    {/* Heading */}
                    <h1 className="text-2xl font-bold text-slate-50 sm:text-3xl">
                        Contact Support
                    </h1>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        Have a question about your order, payment or shopping
                        experience? We're here to help.
                    </p>


                    {/* Support Email */}
                    <div className="my-6 border-t border-white/10 pt-6">

                        <p className="text-sm text-slate-400">
                            Email us at
                        </p>

                        <p className="mt-2 break-all font-medium text-sky-400">
                            {supportEmail}
                        </p>

                    </div>


                    {/* Send Email */}
                    <a
                        href={`mailto:${supportEmail}`}
                        className="block w-full rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98]"
                    >
                        Send Email
                    </a>


                    {/* Back to Home */}
                    <Link
                        to="/"
                        className="mt-5 inline-block text-sm text-slate-400 transition-colors hover:text-sky-400"
                    >
                        ← Back to Home
                    </Link>

                </div>

            </main>

        </>
    );
};

export default ContactSupport;