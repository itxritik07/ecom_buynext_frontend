import { Link } from "react-router";

const HomeBanner = ({ scrollToSection }) => {

    const bannerImage = "https://ik.imagekit.io/itxritik07/02_BuyNext/branding/buynext-hero-banner.png";

    return (
        <section className="mx-auto max-w-400 px-4 pt-24 sm:px-6 sm:pt-28 lg:px-8">

            <div className="group relative isolate overflow-hidden rounded-3xl border border-blue-400/15 bg-[#030a24] shadow-2xl shadow-blue-950/40 sm:rounded-4xl">

                {/* Banner Background Image */}
                <div className="relative aspect-video overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">

                    <img
                        src={bannerImage}
                        alt="BuyNext premium technology collection"
                        fetchPriority="high"
                        className="buynext-banner-image h-full w-full object-cover object-right"
                    />

                    {/* Mobile Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#030a24] via-transparent to-transparent lg:hidden" />

                </div>


                {/* Desktop Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#030a24]/95 via-[#030a24]/35 to-transparent lg:block" />


                {/* Bottom Gradient */}
                <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-t from-[#030a24]/60 via-transparent to-transparent lg:block" />


                {/* Animated Background Glow */}
                <div className="buynext-banner-glow pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />


                {/* Animated Light Sweep */}
                <div
                    aria-hidden="true"
                    className="buynext-banner-sweep pointer-events-none absolute inset-0"
                />


                {/* Floating Particles */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    {Array.from({ length: 12 }).map((_, index) => (

                        <span
                            key={index}
                            className="buynext-banner-particle absolute h-1 w-1 rounded-full bg-sky-400"
                            style={{
                                left: `${(index * 13 + 7) % 100}%`,
                                top: `${(index * 19 + 12) % 100}%`,
                                animationDelay: `${index * 0.7}s`,
                                animationDuration: `${5 + index % 4}s`
                            }}
                        />

                    ))}
                </div>


                {/* Main Banner Content */}
                <div className="relative z-10 flex items-center px-6 pb-10 pt-2 sm:px-10 sm:pb-12 lg:min-h-140 lg:px-14 lg:py-16 xl:min-h-160 xl:px-20">

                    <div className="w-full max-w-xl">


                        {/* Brand Badge */}
                        <div className="buynext-banner-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 backdrop-blur-xl">

                            <span className="relative flex h-2 w-2">

                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75 motion-reduce:animate-none" />

                                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />

                            </span>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300 sm:text-xs">
                                The Future of Everyday Tech
                            </span>

                        </div>


                        {/* Brand Name */}
                        <p className="buynext-banner-reveal buynext-delay-1 mb-4 text-xl font-bold tracking-tight sm:text-2xl">

                            <span className="text-slate-50">
                                Buy
                            </span>

                            <span className="bg-linear-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Next
                            </span>

                        </p>


                        {/* Main Heading */}
                        <h2 className="buynext-banner-reveal buynext-delay-2 text-4xl font-bold leading-[1.12] tracking-tight text-slate-50 sm:text-5xl lg:text-5xl xl:text-6xl">

                            Beyond ordinary.

                            <br />

                            Built for

                            <br />

                            <span className="home-gradient-text bg-linear-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                tomorrow.
                            </span>

                        </h2>


                        {/* Description */}
                        <p className="buynext-banner-reveal buynext-delay-3 mt-6 max-w-md text-sm leading-7 text-slate-300 sm:text-base">

                            Premium technology. Smarter living.
                            Discover a collection of innovative products
                            designed to elevate your everyday experience.

                        </p>


                        {/* Action Buttons */}
                        <div className="buynext-banner-reveal buynext-delay-4 mt-8 flex flex-wrap items-center gap-3">

                            <Link
                                to="/products"
                                className="group/button inline-flex items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition-all duration-300 hover:-translate-y-1 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/40 active:scale-[0.98]"
                            >
                                Explore Collection

                                <span className="text-lg transition-transform duration-300 group-hover/button:translate-x-1">
                                    →
                                </span>

                            </Link>


                            <button
                                type="button"
                                onClick={() => scrollToSection("home-products")}
                                className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-sky-500/10 hover:text-sky-300 active:scale-[0.98]"
                            >
                                Discover More
                            </button>

                        </div>


                        {/* Decorative Branding Line */}
                        <div className="buynext-banner-reveal buynext-delay-5 mt-10 flex items-center gap-3">

                            <span className="h-px w-10 bg-linear-to-r from-sky-400 to-transparent" />

                            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 sm:text-xs">
                                Technology Meets Lifestyle
                            </span>

                        </div>

                    </div>

                </div>


                {/* Decorative Bottom Border */}
                <div className="absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-sky-400/60 to-transparent" />

            </div>

        </section>
    );
};

export default HomeBanner;