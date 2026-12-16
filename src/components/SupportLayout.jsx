import { Link } from "react-router";


const SupportLayout = ({ title, description, children }) => {
    return (
        <main className="mx-auto min-h-[65vh] max-w-4xl px-4 py-12 sm:px-6 lg:py-20">

            {/* Back Link */}
            <Link
                to="/"
                className="mb-6 inline-block text-sm text-sky-400 transition hover:text-sky-300"
            >
                ← Back to Home
            </Link>


            {/* Support Card */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-10">

                {/* Page Header */}
                <div className="mb-8 border-b border-white/10 pb-6">

                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        BuyNext Support
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                        {title}
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                        {description}
                    </p>

                </div>


                {/* Page Content */}
                <div className="space-y-7 text-sm leading-7 text-slate-400 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-slate-100">
                    {children}
                </div>

            </div>

        </main>
    );
};

export default SupportLayout;