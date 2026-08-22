import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const { user, logout } = useAuth();

    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        {
            name: "Overview",
            path: "/dashboard",
            icon: "▦",
        },
        {
            name: "Transactions",
            path: "/transactions",
            icon: "↔",
        },
        {
            name: "Risk Analysis",
            path: "/risk-analysis",
            icon: "◇",
        },
        {
            name: "Investigations",
            path: "/investigations",
            icon: "▤",
        },
        {
            name: "Profile",
            path: "/profile",
            icon: "○",
        },
        {
            name: "Analyze Transaction",
            path: "/analyze-transaction",
            icon: "▣"
        }
    ];

    const handleNavigation = (path) => {
        navigate(path);
        setIsOpen(false);
    };

    const handleLogout = () => {
        logout();

        navigate("/login", {
            replace: true,
        });

        setIsOpen(false);
    };

    return (
        <>
            {/* =================================
                MOBILE TOP BAR
            ================================= */}

            <header className="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 bg-[#11141b]/95 backdrop-blur-xl border-b border-slate-800 px-4 flex items-center justify-between">

                {/* Menu button */}

                <button
                    onClick={() => setIsOpen(true)}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition"
                >
                    ☰
                </button>


                {/* Logo */}

                <div className="flex items-center gap-2">

                    <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                        ◇
                    </div>

                    <h1 className="font-semibold text-white">
                        Razor
                        <span className="text-cyan-400">
                            Sentinel
                        </span>
                    </h1>

                </div>


                {/* User avatar */}

                <div className="w-9 h-9 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 font-semibold">

                    {user?.name
                        ?.charAt(0)
                        ?.toUpperCase() || "U"}

                </div>

            </header>


            {/* =================================
                MOBILE OVERLAY
            ================================= */}

            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                />
            )}


            {/* =================================
                SIDEBAR
            ================================= */}

            <aside
                className={`
                    fixed
                    top-0
                    bottom-0
                    left-0
                    z-50
                    w-72
                    bg-[#151820]
                    border-r
                    border-slate-800
                    flex
                    flex-col
                    transition-transform
                    duration-300
                    ease-in-out

                    lg:translate-x-0

                    ${
                        isOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >

                {/* =================================
                    LOGO
                ================================= */}

                <div className="px-6 py-7 border-b border-slate-800">

                    <div className="flex items-center justify-between">

                        <div className="flex items-center gap-3">

                            {/* Logo icon */}

                            <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-xl">
                                ◇
                            </div>


                            {/* Logo text */}

                            <div>

                                <h1 className="text-lg font-bold text-white">

                                    Razor
                                    <span className="text-cyan-400">
                                        Sentinel
                                    </span>

                                </h1>

                                <p className="text-[10px] text-slate-500 tracking-wide">
                                    TRANSACTION SECURITY
                                </p>

                            </div>

                        </div>


                        {/* Mobile close button */}

                        <button
                            onClick={() => setIsOpen(false)}
                            className="lg:hidden w-8 h-8 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition"
                        >
                            ✕
                        </button>

                    </div>

                </div>


                {/* =================================
                    MAIN MENU
                ================================= */}

                <nav className="px-4 py-7">

                    <p className="px-3 mb-4 text-xs tracking-widest text-slate-600">
                        MAIN MENU
                    </p>


                    <div className="space-y-2">

                        {menuItems.map((item) => {

                            const active =
                                location.pathname === item.path;

                            return (
                                <button
                                    key={item.path}
                                    onClick={() =>
                                        handleNavigation(item.path)
                                    }
                                    className={`
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-4
                                        py-3
                                        rounded-xl
                                        text-left
                                        transition

                                        ${
                                            active
                                                ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/10"
                                                : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                                        }
                                    `}
                                >

                                    <span className="w-5 text-center">
                                        {item.icon}
                                    </span>

                                    <span>
                                        {item.name}
                                    </span>

                                </button>
                            );
                        })}

                    </div>

                </nav>


                {/* =================================
                    USER SECTION
                ================================= */}

                <div className="mt-auto p-4 border-t border-slate-800">

                    {/* User information */}

                    <div className="flex items-center gap-3 mb-4">

                        {/* Avatar */}

                        <div className="w-10 h-10 shrink-0 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 font-semibold">

                            {user?.name
                                ?.charAt(0)
                                ?.toUpperCase() || "U"}

                        </div>


                        {/* Name + email */}

                        <div className="min-w-0">

                            <p className="text-sm font-semibold text-white truncate">

                                {user?.name || "User"}

                            </p>

                            <p className="text-xs text-slate-500 truncate">

                                {user?.email || "user@example.com"}

                            </p>

                        </div>

                    </div>


                    {/* Logout */}

                    <button
                        onClick={handleLogout}
                        className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/5 transition"
                    >
                        Sign out
                    </button>

                </div>

            </aside>
        </>
    );
}

export default Sidebar;