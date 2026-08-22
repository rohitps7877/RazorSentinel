import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar.jsx";
import BackButton from "../components/BackButton.jsx";

function RiskAnalysis() {

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // =========================
    // FETCH TRANSACTIONS
    // =========================

    useEffect(() => {

        const fetchTransactions = async () => {

            try {

                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token");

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
                    "Failed to fetch transactions:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load risk analysis"
                );

            } finally {

                setLoading(false);

            }
        };


        fetchTransactions();

    }, []);


    // =========================
    // RISK CALCULATIONS
    // =========================

    const totalTransactions =
        transactions.length;


    const lowRisk =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "LOW"
        ).length;


    const mediumRisk =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "MEDIUM"
        ).length;


    const highRisk =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "HIGH"
        ).length;


    const criticalRisk =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "CRITICAL"
        ).length;


    const averageRiskScore =
        totalTransactions > 0
            ? Math.round(
                transactions.reduce(
                    (sum, transaction) =>
                        sum +
                        Number(
                            transaction.riskScore || 0
                        ),
                    0
                ) / totalTransactions
            )
            : 0;


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="min-h-screen bg-[#0b0d13] text-white">

                <Sidebar />

                <main className="min-h-screen lg:ml-72 pt-16 lg:pt-0 flex items-center justify-center">

                    <div className="text-center">

                        <div className="w-10 h-10 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4"></div>

                        <p className="text-slate-400">
                            Loading risk analysis...
                        </p>

                    </div>

                </main>

            </div>

        );
    }


    return (

        <div className="min-h-screen bg-[#0b0d13] text-white">

            {/* =========================
                SIDEBAR
            ========================= */}

            <Sidebar />


            {/* =========================
                MAIN CONTENT
            ========================= */}

            <main className="min-h-screen lg:ml-72 pt-16 lg:pt-0">


                {/* =========================
                    HEADER
                ========================= */}

                <header className="h-20 border-b border-slate-800 flex items-center justify-between px-6 lg:px-10">

                    <div>

                        <p className="text-xs text-slate-500 tracking-widest">
                            SECURITY CENTER
                        </p>

                        <h1 className="text-xl font-semibold">
                            Risk Analysis
                        </h1>

                    </div>


                    <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                        Analysis active

                    </div>

                </header>


                {/* =========================
                    PAGE CONTENT
                ========================= */}

                <section className="p-5 sm:p-6 lg:p-10">

                    <div className="max-w-7xl mx-auto">


                        {/* Back button */}

                        <BackButton />


                        {/* =========================
                            INTRODUCTION
                        ========================= */}

                        <div className="mb-8">

                            <p className="text-cyan-400 text-sm mb-2">
                                Transaction intelligence
                            </p>

                            <h2 className="text-3xl lg:text-4xl font-bold">
                                Risk overview
                            </h2>

                            <p className="text-slate-500 mt-2 max-w-2xl">
                                Analyze transaction risk and identify
                                suspicious activity.
                            </p>

                        </div>


                        {/* =========================
                            ERROR
                        ========================= */}

                        {error && (

                            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-red-400">

                                {error}

                            </div>

                        )}


                        {/* =========================
                            STATISTICS
                        ========================= */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">


                            {/* Total */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Total Transactions
                                </p>

                                <p className="text-4xl font-bold mt-3">
                                    {totalTransactions}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Transactions analyzed
                                </p>

                            </div>


                            {/* Low */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Low Risk
                                </p>

                                <p className="text-4xl font-bold text-emerald-400 mt-3">
                                    {lowRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Normal activity
                                </p>

                            </div>


                            {/* Medium */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Medium Risk
                                </p>

                                <p className="text-4xl font-bold text-yellow-400 mt-3">
                                    {mediumRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Needs monitoring
                                </p>

                            </div>


                            {/* High / Critical */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    High / Critical
                                </p>

                                <p className="text-4xl font-bold text-red-400 mt-3">
                                    {highRisk + criticalRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Requires attention
                                </p>

                            </div>

                        </div>


                        {/* =========================
                            AVERAGE RISK SCORE
                        ========================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6 mb-8">

                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5">


                                {/* Score */}

                                <div>

                                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                                        Average Risk Score
                                    </p>

                                    <p className="text-5xl font-bold mt-3">

                                        {averageRiskScore}

                                        <span className="text-lg text-slate-500 ml-1">
                                            /100
                                        </span>

                                    </p>

                                </div>


                                {/* Status */}

                                <div className="sm:text-right">

                                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                                        Status
                                    </p>

                                    <p
                                        className={`mt-2 font-semibold ${
                                            averageRiskScore >= 70
                                                ? "text-red-400"
                                                : averageRiskScore >= 40
                                                    ? "text-yellow-400"
                                                    : "text-emerald-400"
                                        }`}
                                    >
                                        {averageRiskScore >= 70
                                            ? "High Risk"
                                            : averageRiskScore >= 40
                                                ? "Moderate Risk"
                                                : "Low Risk"}
                                    </p>

                                </div>

                            </div>


                            {/* Progress */}

                            <div className="mt-6">

                                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

                                    <div
                                        className="h-full bg-cyan-400 rounded-full transition-all duration-500"
                                        style={{
                                            width: `${averageRiskScore}%`
                                        }}
                                    />

                                </div>

                                <div className="flex justify-between text-xs text-slate-600 mt-2">

                                    <span>
                                        0
                                    </span>

                                    <span>
                                        50
                                    </span>

                                    <span>
                                        100
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            RISK DISTRIBUTION
                        ========================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                            <h3 className="text-xl font-semibold">
                                Risk distribution
                            </h3>

                            <p className="text-slate-500 mt-1 mb-6">
                                Current transaction risk levels
                            </p>


                            <div className="space-y-6">


                                {/* LOW */}

                                <div>

                                    <div className="flex justify-between mb-2">

                                        <span className="text-slate-300">
                                            Low
                                        </span>

                                        <span className="text-emerald-400">
                                            {lowRisk}
                                        </span>

                                    </div>


                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                                        <div
                                            className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                                            style={{
                                                width:
                                                    totalTransactions
                                                        ? `${(
                                                            lowRisk /
                                                            totalTransactions
                                                        ) * 100}%`
                                                        : "0%"
                                            }}
                                        />

                                    </div>

                                </div>


                                {/* MEDIUM */}

                                <div>

                                    <div className="flex justify-between mb-2">

                                        <span className="text-slate-300">
                                            Medium
                                        </span>

                                        <span className="text-yellow-400">
                                            {mediumRisk}
                                        </span>

                                    </div>


                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                                        <div
                                            className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                                            style={{
                                                width:
                                                    totalTransactions
                                                        ? `${(
                                                            mediumRisk /
                                                            totalTransactions
                                                        ) * 100}%`
                                                        : "0%"
                                            }}
                                        />

                                    </div>

                                </div>


                                {/* HIGH */}

                                <div>

                                    <div className="flex justify-between mb-2">

                                        <span className="text-slate-300">
                                            High
                                        </span>

                                        <span className="text-orange-400">
                                            {highRisk}
                                        </span>

                                    </div>


                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                                        <div
                                            className="h-full bg-orange-400 rounded-full transition-all duration-500"
                                            style={{
                                                width:
                                                    totalTransactions
                                                        ? `${(
                                                            highRisk /
                                                            totalTransactions
                                                        ) * 100}%`
                                                        : "0%"
                                            }}
                                        />

                                    </div>

                                </div>


                                {/* CRITICAL */}

                                <div>

                                    <div className="flex justify-between mb-2">

                                        <span className="text-slate-300">
                                            Critical
                                        </span>

                                        <span className="text-red-400">
                                            {criticalRisk}
                                        </span>

                                    </div>


                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                                        <div
                                            className="h-full bg-red-400 rounded-full transition-all duration-500"
                                            style={{
                                                width:
                                                    totalTransactions
                                                        ? `${(
                                                            criticalRisk /
                                                            totalTransactions
                                                        ) * 100}%`
                                                        : "0%"
                                            }}
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            RISK SUMMARY
                        ========================= */}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">


                            {/* Safe */}

                            <div className="bg-[#151820] border border-emerald-400/10 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Safe Activity
                                </p>

                                <p className="text-2xl font-bold text-emerald-400 mt-3">
                                    {lowRisk}
                                </p>

                                <p className="text-sm text-slate-600 mt-1">
                                    Low-risk transactions
                                </p>

                            </div>


                            {/* Monitoring */}

                            <div className="bg-[#151820] border border-yellow-400/10 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Monitoring
                                </p>

                                <p className="text-2xl font-bold text-yellow-400 mt-3">
                                    {mediumRisk}
                                </p>

                                <p className="text-sm text-slate-600 mt-1">
                                    Medium-risk transactions
                                </p>

                            </div>


                            {/* Threats */}

                            <div className="bg-[#151820] border border-red-400/10 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Threats
                                </p>

                                <p className="text-2xl font-bold text-red-400 mt-3">
                                    {highRisk + criticalRisk}
                                </p>

                                <p className="text-sm text-slate-600 mt-1">
                                    High and critical transactions
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default RiskAnalysis;