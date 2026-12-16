const Loader = () => {
    return (
        <div
            role="status"
            aria-label="Loading"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-xl"
        >

            <div className="relative h-[50px] w-20">

                {/* Loading Text */}
                <span className="loader-text absolute top-0 text-xs font-medium tracking-wider text-sky-300">
                    Loading
                </span>


                {/* Loading Animation */}
                <span className="loader-bar absolute bottom-0 block h-4 w-4 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30" />

            </div>

        </div>
    );
};

export default Loader;