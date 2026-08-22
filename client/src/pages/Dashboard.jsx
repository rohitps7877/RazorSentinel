import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../services/api";

function Dashboard() {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ======================================================
    // FETCH LOGGED-IN USER'S TRANSACTIONS
    // ======================================================

    useEffect(() => {

        const fetchTransactions = async () => {

            try {

                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token");

                if (!token) {

                    setTransactions([]);

                    setError("Authentication required.");

                    return;
                }


                const response = await API.get(
                    "/transactions",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );


                setTransactions(
                    response.data.transactions || []
                );

            } catch (error) {

                console.error(
                    "Failed to fetch dashboard transactions:",
                    error
                );

                setTransactions([]);

                setError(
                    error.response?.data?.message ||
                    "Failed to load transactions."
                );

            } finally {

                setLoading(false);

            }

        };


        if (user) {
            fetchTransactions();
        } else {
            setTransactions([]);
            setLoading(false);
        }

    }, [user?.userId]);


    // ======================================================
    // DASHBOARD CALCULATIONS
    // ======================================================

    const totalTransactions =
        transactions.length;


    const highRiskTransactions =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "HIGH" ||
                transaction.riskLevel === "CRITICAL"
        ).length;


    // Backend sorts newest first,
    // so the first transaction is the latest one.
    const latestTransaction =
        transactions.length > 0
            ? transactions[0]
            : null;


    const latestRiskScore =
        latestTransaction
            ? Number(latestTransaction.riskScore || 0)
            : 0;


    const latestRiskLevel =
        latestTransaction?.riskLevel || "LOW";


    // ======================================================
    // RISK STYLE
    // ======================================================

    const getRiskStyle = (riskLevel) => {

        switch (riskLevel) {

            case "CRITICAL":

                return {
                    text: "text-red-400",
                    bg: "bg-red-400/10",
                    icon: "!"
                };


            case "HIGH":

                return {
                    text: "text-orange-400",
                    bg: "bg-orange-400/10",
                    icon: "!"
                };


            case "MEDIUM":

                return {
                    text: "text-yellow-400",
                    bg: "bg-yellow-400/10",
                    icon: "!"
                };


            case "LOW":

            default:

                return {
                    text: "text-emerald-400",
                    bg: "bg-emerald-400/10",
                    icon: "✓"
                };
        }

    };


    const latestRiskStyle =
        getRiskStyle(latestRiskLevel);


    // ======================================================
    // RISK FACTORS
    // ======================================================

    const riskFactors =
        latestTransaction?.riskFactors || {};


    const amountRisk =
        Number(riskFactors.amount) || 0;


    const locationRisk =
        Number(riskFactors.location) || 0;


    const deviceRisk =
        Number(riskFactors.device) || 0;


    const timeRisk =
        Number(riskFactors.time) || 0;


    const velocityRisk =
        Number(
            latestTransaction?.velocityScore
        ) || 0;


    // ======================================================
    // ML FRAUD PROBABILITY
    // ======================================================

    const mlFraudProbability =
        latestTransaction
            ? Math.min(
                Math.max(
                    Number(
                        latestTransaction.mlFraudProbability || 0
                    ) * 100,
                    0
                ),
                100
            )
            : 0;


    // ======================================================
    // RISK BAR COMPONENT
    // ======================================================

    const RiskBar = ({
        name,
        value
    }) => {

        const safeValue =
            Math.min(
                Math.max(
                    Number(value) || 0,
                    0
                ),
                100
            );


        return (

            <div>

                <div className="flex justify-between mb-2">

                    <span className="text-sm text-slate-400">
                        {name}
                    </span>

                    <span className="text-xs text-slate-600">
                        {safeValue}
                    </span>

                </div>


                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">

                    <div
                        className="h-full bg-cyan-400 rounded-full transition-all duration-500"
                        style={{
                            width: `${safeValue}%`
                        }}
                    />

                </div>

            </div>

        );

    };


    // ======================================================
    // UI
    // ======================================================

    return (

        <div className="min-h-screen bg-[#0b0d13] text-white">

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <Sidebar />


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="min-h-screen lg:ml-72 pt-16 lg:pt-0">


                {/* =================================================
                    TOP HEADER
                ================================================= */}

                <header className="h-20 border-b border-slate-800 flex items-center justify-between px-6 lg:px-10">

                    <div>

                        <p className="text-xs text-slate-500 tracking-widest">
                            SECURITY CENTER
                        </p>

                        <h1 className="text-xl font-semibold text-white">
                            Overview
                        </h1>

                    </div>


                    <div className="flex items-center gap-6">

                        {/* System Status */}

                        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                            System operational

                        </div>


                        {/* User */}

                        <div className="hidden sm:flex items-center gap-3 pl-6 border-l border-slate-800">

                            <div className="text-right">

                                <p className="text-sm font-semibold text-white">
                                    {user?.name || "User"}
                                </p>

                                <p className="text-xs text-slate-500">
                                    {user?.role || "user"}
                                </p>

                            </div>


                            <div className="w-10 h-10 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 font-semibold">

                                {user?.name
                                    ?.charAt(0)
                                    ?.toUpperCase() || "U"}

                            </div>

                        </div>

                    </div>

                </header>


                {/* =================================================
                    CONTENT
                ================================================= */}

                <section className="p-5 sm:p-6 lg:p-10">


                    {/* =================================================
                        WELCOME
                    ================================================= */}

                    <div className="mb-8">

                        <p className="text-cyan-400 text-sm mb-3">

                            Good to see you,{" "}

                            {user?.name || "User"}.

                        </p>


                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">

                            Your security overview

                        </h2>


                        <p className="text-slate-500">

                            Monitor your transaction activity and security
                            status from one place.

                        </p>

                    </div>


                    {/* =================================================
                        ERROR
                    ================================================= */}

                    {error && (

                        <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-400">

                            {error}

                        </div>

                    )}


                    {/* =================================================
                        STAT CARDS
                    ================================================= */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">


                        {/* =================================================
                            RISK SCORE
                        ================================================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-xs text-slate-500 uppercase tracking-wide">

                                        Risk Score

                                    </p>


                                    <div className="mt-5">

                                        <span className="text-4xl font-bold">

                                            {latestRiskScore}

                                        </span>


                                        <span className="text-slate-600 text-lg">

                                            /100

                                        </span>

                                    </div>


                                    <p
                                        className={`text-sm mt-2 ${latestRiskStyle.text}`}
                                    >

                                        {latestTransaction
                                            ? latestRiskLevel
                                            : "No activity"}

                                    </p>

                                </div>


                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${latestRiskStyle.bg} ${latestRiskStyle.text}`}
                                >

                                    {latestTransaction
                                        ? latestRiskStyle.icon
                                        : "–"}

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            TOTAL TRANSACTIONS
                        ================================================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-xs text-slate-500 uppercase tracking-wide">

                                        Transactions

                                    </p>


                                    <p className="text-4xl font-bold mt-5">

                                        {totalTransactions}

                                    </p>


                                    <p className="text-slate-600 text-sm mt-2">

                                        Total analyzed

                                    </p>

                                </div>


                                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">

                                    ↔

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            HIGH RISK
                        ================================================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-xs text-slate-500 uppercase tracking-wide">

                                        High Risk

                                    </p>


                                    <p className="text-4xl font-bold mt-5">

                                        {highRiskTransactions}

                                    </p>


                                    <p className="text-slate-600 text-sm mt-2">

                                        Requires attention

                                    </p>

                                </div>


                                <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400">

                                    !

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            ACCOUNT STATUS
                        ================================================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-xs text-slate-500 uppercase tracking-wide">

                                        Account Status

                                    </p>


                                    <p className="text-2xl font-semibold text-emerald-400 mt-7">

                                        Protected

                                    </p>


                                    <p className="text-slate-600 text-sm mt-2">

                                        Security active

                                    </p>

                                </div>


                                <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center text-emerald-400">

                                    ◉

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        LOWER SECTION
                    ================================================= */}

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">


                        {/* =================================================
                            RECENT TRANSACTIONS
                        ================================================= */}

                        <div className="xl:col-span-2 bg-[#151820] border border-slate-800 rounded-2xl overflow-hidden">

                            <div className="p-6 border-b border-slate-800 flex items-center justify-between">

                                <div>

                                    <h3 className="text-lg font-semibold">

                                        Recent transactions

                                    </h3>


                                    <p className="text-sm text-slate-600 mt-1">

                                        Latest analyzed activity

                                    </p>

                                </div>


                                <button
                                    onClick={() =>
                                        navigate("/transactions")
                                    }
                                    className="text-sm text-cyan-400 hover:text-cyan-300 transition"
                                >

                                    View all

                                </button>

                            </div>


                            {/* =================================================
                                LOADING
                            ================================================= */}

                            {loading ? (

                                <div className="p-10 text-center">

                                    <div className="w-8 h-8 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4"></div>

                                    <p className="text-slate-500">

                                        Loading transactions...

                                    </p>

                                </div>

                            ) : transactions.length === 0 ? (

                                /* =================================================
                                    NO TRANSACTIONS
                                ================================================= */

                                <div className="p-10 text-center">

                                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 mx-auto mb-4">

                                        ↔

                                    </div>


                                    <p className="text-slate-400">

                                        No transactions yet.

                                    </p>


                                    <p className="text-sm text-slate-600 mt-2">

                                        Your analyzed transactions will
                                        appear here.

                                    </p>


                                    <button
                                        onClick={() =>
                                            navigate("/analyze-transaction")
                                        }
                                        className="mt-5 text-sm text-cyan-400 hover:text-cyan-300 transition"
                                    >

                                        Analyze your first transaction →

                                    </button>

                                </div>

                            ) : (

                                /* =================================================
                                    TRANSACTIONS
                                ================================================= */

                                transactions
                                    .slice(0, 3)
                                    .map((transaction) => {

                                        const risk =
                                            getRiskStyle(
                                                transaction.riskLevel
                                            );


                                        return (

                                            <div
                                                key={
                                                    transaction._id ||
                                                    transaction.transactionId
                                                }
                                                className="px-5 sm:px-6 py-5 border-b border-slate-800 last:border-b-0 flex items-center justify-between gap-4"
                                            >

                                                <div className="flex items-center gap-4 min-w-0">

                                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400">

                                                        ↔

                                                    </div>


                                                    <div className="min-w-0">

                                                        <p className="font-semibold truncate">

                                                            {transaction.transactionId ||
                                                                "Transaction"}

                                                        </p>


                                                        <p className="text-sm text-slate-600 truncate">

                                                            {transaction.location ||
                                                                "Unknown location"}

                                                        </p>

                                                    </div>

                                                </div>


                                                <div className="text-right shrink-0">

                                                    <p className="font-semibold">

                                                        ₹
                                                        {Number(
                                                            transaction.amount || 0
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}

                                                    </p>


                                                    <p
                                                        className={`text-xs mt-1 ${risk.text}`}
                                                    >

                                                        {transaction.riskLevel ||
                                                            "LOW"}

                                                    </p>

                                                </div>

                                            </div>

                                        );

                                    })

                            )}

                        </div>


                        {/* =================================================
                            RISK PROFILE
                        ================================================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl overflow-hidden">

                            <div className="p-6 border-b border-slate-800">

                                <h3 className="text-lg font-semibold">

                                    Risk profile

                                </h3>


                                <p className="text-sm text-slate-600 mt-1">

                                    Current risk factors

                                </p>

                            </div>


                            <div className="p-6 space-y-7">


                                <RiskBar
                                    name="Amount"
                                    value={amountRisk}
                                />


                                <RiskBar
                                    name="Location"
                                    value={locationRisk}
                                />


                                <RiskBar
                                    name="Device"
                                    value={deviceRisk}
                                />


                                <RiskBar
                                    name="Time"
                                    value={timeRisk}
                                />


                                <RiskBar
                                    name="Velocity"
                                    value={velocityRisk}
                                />


                                {/* =================================================
                                    ML FRAUD PROBABILITY
                                ================================================= */}

                                <div className="pt-5 border-t border-slate-800">

                                    <div className="flex justify-between mb-2">

                                        <span className="text-sm text-slate-400">

                                            ML Fraud Probability

                                        </span>


                                        <span className="text-xs text-slate-500">

                                            {mlFraudProbability.toFixed(1)}%

                                        </span>

                                    </div>


                                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">

                                        <div
                                            className="h-full bg-cyan-400 rounded-full transition-all duration-500"
                                            style={{
                                                width: `${mlFraudProbability}%`
                                            }}
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        MACHINE LEARNING INSIGHT
                    ================================================= */}

                    {latestTransaction && (

                        <div className="mt-6 bg-[#151820] border border-cyan-400/10 rounded-2xl p-6">

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                                <div>

                                    <p className="text-xs text-cyan-400 uppercase tracking-wider">

                                        Machine Learning Analysis

                                    </p>


                                    <h3 className="text-lg font-semibold mt-2">

                                        Fraud detection model

                                    </h3>


                                    <p className="text-sm text-slate-500 mt-1">

                                        The ML model evaluated the latest
                                        transaction using behavioral and
                                        transaction features.

                                    </p>

                                </div>


                                <div className="text-left sm:text-right">

                                    <p className="text-xs text-slate-500">

                                        Fraud probability

                                    </p>


                                    <p className="text-3xl font-bold text-cyan-400 mt-1">

                                        {mlFraudProbability.toFixed(1)}%

                                    </p>


                                    <p
                                        className={`text-xs mt-1 ${
                                            latestTransaction.mlFraud
                                                ? "text-red-400"
                                                : "text-emerald-400"
                                        }`}
                                    >

                                        {latestTransaction.mlFraud
                                            ? "ML flagged transaction"
                                            : "ML considers transaction normal"}

                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                </section>

            </main>

        </div>

    );
}

export default Dashboard;