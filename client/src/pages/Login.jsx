import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const data = await loginUser(formData);

            login(data.user, data.token);

            // Go to dashboard
            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#080c14] text-white flex items-center justify-center px-4 py-8">

            {/* Background glow */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">

                <div className="absolute top-[-180px] left-[-120px] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />

                <div className="absolute bottom-[-180px] right-[-120px] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />

            </div>

            <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">

                {/* LEFT SIDE */}
                <div className="hidden lg:block">

                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-10">

                        <div className="w-11 h-11 rounded-xl border border-cyan-400/20 bg-cyan-400/5 flex items-center justify-center">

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
                                    d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.8"
                                    d="M9.5 12l1.7 1.7 3.8-4"
                                />
                            </svg>

                        </div>

                        <div>
                            <h1 className="text-xl font-semibold">
                                Razor<span className="text-cyan-400">Sentinel</span>
                            </h1>

                            <p className="text-xs text-slate-500">
                                Intelligent Transaction Security
                            </p>
                        </div>

                    </div>

                    {/* Main heading */}
                    <div>

                        <p className="text-sm uppercase tracking-[0.25em] text-cyan-400 mb-4">
                            Welcome back
                        </p>

                        <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                            Secure your money.
                            <br />

                            <span className="text-slate-500">
                                Trust every transaction.
                            </span>
                        </h2>

                        <p className="mt-6 text-slate-400 leading-7 max-w-md">
                            RazorSentinel continuously analyzes transaction
                            behavior and detects suspicious activity before
                            it becomes a threat.
                        </p>

                    </div>

                    {/* Security features */}
                    <div className="mt-10 space-y-4">

                        <div className="flex items-center gap-4">

                            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                                🔒
                            </div>

                            <div>
                                <p className="font-medium">
                                    Secure Authentication
                                </p>

                                <p className="text-sm text-slate-500">
                                    Protected with encrypted credentials
                                </p>
                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                                ◉
                            </div>

                            <div>
                                <p className="font-medium">
                                    Intelligent Risk Detection
                                </p>

                                <p className="text-sm text-slate-500">
                                    Monitor transaction behavior in real time
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* LOGIN CARD */}
                <div className="w-full max-w-md mx-auto">

                    <div className="bg-[#10151f]/95 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-6">

                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">

                            <div>

                                <h2 className="text-xl sm:text-2xl font-semibold">
                                    Welcome back
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Sign in to your account
                                </p>

                            </div>

                            <div className="w-11 h-11 rounded-xl bg-cyan-400/5 border border-cyan-400/20 flex items-center justify-center">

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
                                        d="M15 20a6 6 0 00-12 0"
                                    />

                                    <circle
                                        cx="9"
                                        cy="7"
                                        r="4"
                                        strokeWidth="1.8"
                                    />

                                </svg>

                            </div>

                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >

                            {/* Email */}
                            <div>

                                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className="w-full h-11 px-4 rounded-lg bg-[#090e17] border border-slate-800 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                />

                            </div>

                            {/* Password */}
                            <div>

                                <div className="flex items-center justify-between mb-1.5">

                                    <label className="text-sm font-medium text-slate-300">
                                        Password
                                    </label>

                                    <span className="text-xs text-slate-600">
                                        Keep it secure
                                    </span>

                                </div>

                                <div className="relative">

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        autoComplete="current-password"
                                        required
                                        className="w-full h-11 px-4 pr-12 rounded-lg bg-[#090e17] border border-slate-800 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400 transition"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>

                            </div>

                            {/* Login button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-11 mt-2 rounded-lg bg-cyan-400 text-[#061018] font-semibold text-sm transition hover:bg-cyan-300 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Signing in..." : "Sign in"}
                            </button>

                        </form>

                        {/* Divider */}
                        <div className="flex items-center gap-3 my-5">

                            <div className="h-px flex-1 bg-slate-800" />

                            <span className="text-[10px] tracking-wider text-slate-600">
                                NEW TO RAZORSENTINEL?
                            </span>

                            <div className="h-px flex-1 bg-slate-800" />

                        </div>

                        {/* Register */}
                        <Link
                            to="/register"
                            className="w-full h-10 rounded-lg border border-slate-800 flex items-center justify-center text-sm font-medium text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-900/50 transition"
                        >
                            Create a new account
                        </Link>

                        {/* Footer */}
                        <p className="text-center text-xs text-slate-600 mt-4">
                            Your credentials are securely protected.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;