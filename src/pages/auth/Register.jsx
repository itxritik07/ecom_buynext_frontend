import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/Loader";


const Register = () => {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { loading, handleRegister } = useAuth();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await handleRegister({ username, phone, email, password });
            navigate("/");
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    if (loading) {
        return (
            <Loader />
        );
    }

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-10">

            {/* Glass Container */}
            <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl border border-blue-400/15 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/30">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50">
                        Create Account
                    </h1>

                    <p className="text-sm text-slate-400 mt-2">
                        Join BuyNext and start shopping
                    </p>
                </div>

                <form
                    className="space-y-4"
                    onSubmit={handleSubmit}
                >

                    {/* Error Message */}
                    {error && (
                        <div
                            role="alert"
                            className="flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 backdrop-blur-xl"
                        >
                            <svg
                                className="h-5 w-5 shrink-0"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.7}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 8v4M12 16h.01" />
                            </svg>

                            <span>{error}</span>
                        </div>
                    )}


                    {/* Username */}
                    <div className="flex flex-col gap-2">
                        <label
                            className="text-sm font-medium text-slate-300"
                            htmlFor="username"
                        >
                            Username
                        </label>

                        <input
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/30 text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/15"
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                        <label
                            className="text-sm font-medium text-slate-300"
                            htmlFor="phone"
                        >
                            Phone
                        </label>

                        <input
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/30 text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/15"
                            type="text"
                            id="phone"
                            name="phone"
                            placeholder="Enter phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label
                            className="text-sm font-medium text-slate-300"
                            htmlFor="email"
                        >
                            Email
                        </label>

                        <input
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/30 text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/15"
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-2">

                        <label
                            className="text-sm font-medium text-slate-300"
                            htmlFor="password"
                        >
                            Password
                        </label>


                        <div className="relative">

                            <input
                                className="w-full pl-4 pr-12 py-3 rounded-xl border border-white/10 bg-slate-950/30 text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/15"
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />


                            {/* Show / Hide Password */}
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center text-slate-400 transition-colors duration-200 hover:text-sky-400"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >

                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.7}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >

                                    {showPassword ? (

                                        <>
                                            {/* Eye Off */}
                                            <path d="M3 3l18 18" />
                                            <path d="M10.6 10.7a2 2 0 002.7 2.7" />
                                            <path d="M9.9 5.2A10.9 10.9 0 0112 5c7 0 10 7 10 7a13 13 0 01-2 2.9M6.5 6.5C3.5 8.5 2 12 2 12s3 7 10 7a10 10 0 005.5-1.5" />
                                        </>

                                    ) : (

                                        <>
                                            {/* Eye */}
                                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </>

                                    )}

                                </svg>

                            </button>

                        </div>

                    </div>

                    {/* Register Button */}
                    <button
                        className="w-full py-3 mt-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                        type="submit"
                    >
                        Register
                    </button>

                </form>

                {/* Divider */}
                <div className="border-t border-white/10 mt-7 pt-6">

                    <p className="text-center text-sm text-slate-400">
                        Already have an account?{" "}

                        <Link
                            className="font-semibold text-sky-400 hover:text-sky-300 hover:underline transition-colors duration-200"
                            to="/login"
                        >
                            Login
                        </Link>
                    </p>

                </div>

            </div>
        </main>
    );
};

export default Register;