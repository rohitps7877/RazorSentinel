import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId: "",
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await api.post(
                "/auth/register",
                formData
            );

            setSuccess(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#070b14] text-white overflow-x-hidden">

            {/* Background effects */}

            <div className="fixed inset-0 pointer-events-none">

                <div className="absolute -top-40 -left-40 w-80 sm:w-96 h-80 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl" />

                <div className="absolute -bottom-40 -right-40 w-80 sm:w-96 h-80 sm:h-96 bg-blue-600/10 rounded-full blur-3xl" />

            </div>


            {/* Grid background */}

            <div
                className="fixed inset-0 opacity-[0.035] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "50px 50px"
                }}
            />


            {/* Main */}

            <main className="relative min-h-screen flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">

                <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">


                    {/* ===================================== */}
                    {/* LEFT SIDE */}
                    {/* ===================================== */}

                    <section className="hidden lg:block">

                        {/* Logo */}

                        <div className="flex items-center gap-3 mb-10">

                            <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">

                                <svg
                                    className="w-6 h-6 text-cyan-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.8"
                                        d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z"
                                    />
                                </svg>

                            </div>

                            <div>

                                <h1 className="text-xl font-semibold tracking-wide">
                                    Razor<span className="text-cyan-400">
                                        Sentinel
                                    </span>
                                </h1>

                                <p className="text-xs text-slate-500">
                                    Intelligent Transaction Security
                                </p>

                            </div>

                        </div>


                        {/* Heading */}

                        <div className="max-w-xl">

                            <p className="text-cyan-400 text-sm font-medium tracking-[0.18em] uppercase mb-4">
                                Secure your transactions
                            </p>

                            <h2 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">

                                Smarter protection.
                                <br />

                                <span className="text-slate-500">
                                    Safer payments.
                                </span>

                            </h2>

                            <p className="mt-6 text-slate-400 leading-relaxed max-w-lg">
                                RazorSentinel analyzes transaction behavior,
                                detects suspicious activity, and helps
                                protect users from financial fraud.
                            </p>

                        </div>


                        {/* Security features */}

                        <div className="mt-10 space-y-4">

                            {/* Feature 1 */}

                            <div className="flex items-center gap-4">

                                <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">

                                    <svg
                                        className="w-5 h-5 text-cyan-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.8"
                                            d="M9 12v-2a3 3 0 116 0v2m-8 0h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2z"
                                        />
                                    </svg>

                                </div>

                                <div>

                                    <p className="text-sm font-medium text-white">
                                        Secure Authentication
                                    </p>

                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Protected with encrypted credentials
                                    </p>

                                </div>

                            </div>


                            {/* Feature 2 */}

                            <div className="flex items-center gap-4">

                                <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">

                                    <svg
                                        className="w-5 h-5 text-cyan-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.8"
                                            d="M12 3l8 4v5c0 4.8-3.2 8.3-8 9-4.8-.7-8-4.2-8-9V7l8-4z"
                                        />

                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.8"
                                            d="M9 12l2 2 4-4"
                                        />
                                    </svg>

                                </div>

                                <div>

                                    <p className="text-sm font-medium text-white">
                                        Intelligent Risk Detection
                                    </p>

                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Monitor transaction behavior in real time
                                    </p>

                                </div>

                            </div>

                        </div>

                    </section>


                    {/* ===================================== */}
                    {/* RIGHT SIDE - REGISTER CARD */}
                    {/* ===================================== */}

                    <section className="w-full max-w-md mx-auto">

                        <div className="bg-[#0d1320]/95 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-4 sm:p-6">


                            {/* Mobile branding */}

                            <div className="lg:hidden text-center mb-7">

                                <div className="flex justify-center mb-4">

                                    <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">

                                        <svg
                                            className="w-6 h-6 text-cyan-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.8"
                                                d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z"
                                            />
                                        </svg>

                                    </div>

                                </div>

                                <h1 className="text-2xl font-bold tracking-tight">
                                    Razor<span className="text-cyan-400">
                                        Sentinel
                                    </span>
                                </h1>

                                <p className="text-xs text-slate-500 mt-1">
                                    Intelligent Transaction Security
                                </p>

                            </div>


                            {/* Header */}

                            <div className="flex items-start justify-between mb-5">

                                <div>

                                    <h2 className="text-xl sm:text-xl font-semibold">
                                        Create account
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Start protecting your transactions
                                    </p>

                                </div>


                                <div className="hidden sm:flex w-10 h-10 shrink-0 rounded-xl bg-cyan-400/10 border border-cyan-400/20 items-center justify-center">

                                    <svg
                                        className="w-5 h-5 text-cyan-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.8"
                                            d="M12 11a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0"
                                        />
                                    </svg>

                                </div>

                            </div>


                            {/* Form */}

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-3"
                            >

                                {/* User ID */}

                                <div>

                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                        User ID
                                    </label>

                                    <input
                                        type="text"
                                        name="userId"
                                        value={formData.userId}
                                        onChange={handleChange}
                                        placeholder="USER005"
                                        required
                                        autoComplete="username"
                                        className="w-full h-10 sm:h-11 px-4 rounded-xl bg-[#080d17] border border-slate-800 text-sm sm:text-base text-white placeholder-slate-600 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                    />

                                </div>


                                {/* Name */}

                                <div>

                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Full name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                        autoComplete="name"
                                        className="w-full h-10 sm:h-11 px-4 rounded-xl bg-[#080d17] border border-slate-800 text-sm sm:text-base text-white placeholder-slate-600 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                    />

                                </div>


                                {/* Email */}

                                <div>

                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                        autoComplete="email"
                                        className="w-full h-10 sm:h-11 px-4 rounded-xl bg-[#080d17] border border-slate-800 text-sm sm:text-base text-white placeholder-slate-600 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                    />

                                </div>


                                {/* Password */}

                                <div>

                                    <div className="flex items-center justify-between mb-2">

                                        <label className="text-sm font-medium text-slate-300">
                                            Password
                                        </label>

                                        <span className="hidden sm:block text-xs text-slate-600">
                                            Keep it secure
                                        </span>

                                    </div>

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        className="w-full h-10 sm:h-11 px-4 rounded-xl bg-[#080d17] border border-slate-800 text-sm sm:text-base text-white placeholder-slate-600 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                    />

                                </div>


                                {/* Error */}

                                {error && (

                                    <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm">

                                        <span className="font-bold">
                                            !
                                        </span>

                                        <span>
                                            {error}
                                        </span>

                                    </div>

                                )}


                                {/* Success */}

                                {success && (

                                    <div className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl px-4 py-3 text-sm">

                                        <span className="font-bold">
                                            ✓
                                        </span>

                                        <span>
                                            {success}
                                        </span>

                                    </div>

                                )}


                                {/* Submit */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-10 sm:h-11 rounded-xl bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 text-slate-950 font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-cyan-400/10 hover:shadow-cyan-400/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                >

                                    {loading ? (

                                        <span className="flex items-center justify-center gap-2">

                                            <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />

                                            Creating account...

                                        </span>

                                    ) : (

                                        "Create account"

                                    )}

                                </button>

                            </form>


                            {/* Divider */}

                            <div className="flex items-center gap-3 my-4">

                                <div className="h-px flex-1 bg-slate-800" />

                                <span className="text-[10px] sm:text-xs text-slate-600 whitespace-nowrap">
                                    ALREADY REGISTERED?
                                </span>

                                <div className="h-px flex-1 bg-slate-800" />

                            </div>


                            {/* Login */}

                            <button
                                type="button"
                                onClick={() => navigate("/login")}
                                className="w-full h-10 rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-800/50 active:bg-slate-800 text-slate-300 font-medium text-sm sm:text-base transition"
                            >
                                Sign in to your account
                            </button>


                            {/* Footer */}

                            <p className="text-center text-[11px] sm:text-xs text-slate-600 mt-4">
                                Your credentials are securely protected.
                            </p>

                        </div>

                    </section>

                </div>

            </main>

        </div>
    );
};

export default Register;