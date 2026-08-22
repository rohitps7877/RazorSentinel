import { useEffect, useState } from "react";
import { getTransactions } from "../services/api";
import Sidebar from "../components/Sidebar.jsx";
import BackButton from "../components/BackButton.jsx";

function Transactions() {

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [riskFilter, setRiskFilter] = useState("ALL");


    // =========================
    // LOAD TRANSACTIONS
    // =========================

    useEffect(() => {

        const loadTransactions = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getTransactions();

                setTransactions(
                    data.transactions || []
                );

            } catch (error) {

                console.error(
                    "Failed to load transactions:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load transactions"
                );

            } finally {

                setLoading(false);

            }

        };

        loadTransactions();

    }, []);


    // =========================
    // FILTER TRANSACTIONS
    // =========================

    const filteredTransactions =
        transactions.filter((transaction) => {

            const searchText =
                search.toLowerCase().trim();


            const matchesSearch =
                transaction.transactionId
                    ?.toLowerCase()
                    .includes(searchText) ||

                transaction.location
                    ?.toLowerCase()
                    .includes(searchText) ||

                transaction.deviceId
                    ?.toLowerCase()
                    .includes(searchText);


            const matchesRisk =
                riskFilter === "ALL" ||
                transaction.riskLevel === riskFilter;


            return (
                matchesSearch &&
                matchesRisk
            );

        });


    // =========================
    // RISK STYLE
    // =========================

    const getRiskStyle = (riskLevel) => {

        if (riskLevel === "CRITICAL") {

            return {
                text: "text-red-400",
                bg: "bg-red-400/10",
                border: "border-red-400/20"
            };

        }


        if (riskLevel === "HIGH") {

            return {
                text: "text-orange-400",
                bg: "bg-orange-400/10",
                border: "border-orange-400/20"
            };

        }


        if (riskLevel === "MEDIUM") {

            return {
                text: "text-yellow-400",
                bg: "bg-yellow-400/10",
                border: "border-yellow-400/20"
            };

        }


        return {
            text: "text-emerald-400",
            bg: "bg-emerald-400/10",
            border: "border-emerald-400/20"
        };

    };


    // =========================
    // RISK COUNTS
    // =========================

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


    const highCriticalRisk =
        transactions.filter(
            (transaction) =>
                transaction.riskLevel === "HIGH" ||
                transaction.riskLevel === "CRITICAL"
        ).length;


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
                            Loading transactions...
                        </p>

                    </div>

                </main>

            </div>

        );

    }


    // =========================
    // ERROR
    // =========================

    if (error) {

        return (

            <div className="min-h-screen bg-[#0b0d13] text-white">

                <Sidebar />

                <main className="min-h-screen lg:ml-72 pt-16 lg:pt-0 flex items-center justify-center px-6">

                    <div className="bg-[#151821] border border-red-500/20 rounded-2xl p-8 text-center max-w-md">

                        <div className="w-12 h-12 mx-auto rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-xl">
                            !
                        </div>

                        <h2 className="text-xl font-semibold mt-5 mb-2">
                            Unable to load transactions
                        </h2>

                        <p className="text-slate-400">
                            {error}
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

                <header className="h-20 border-b border-slate-800 flex items-center justify-between px-5 sm:px-8 lg:px-10">

                    <div>

                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                            Security Center
                        </p>

                        <h1 className="text-xl font-semibold">
                            Transactions
                        </h1>

                    </div>


                    <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                        System operational

                    </div>

                </header>


                {/* =========================
                    CONTENT
                ========================= */}

                <section className="p-5 sm:p-8 lg:p-10">

                    <div className="max-w-[1600px] mx-auto">


                        {/* =========================
                            BACK BUTTON
                        ========================= */}

                        <BackButton />


                        {/* =========================
                            PAGE TITLE
                        ========================= */}

                        <div className="mb-8">

                            <p className="text-cyan-400 text-sm mb-2">
                                Transaction monitoring
                            </p>

                            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                                Transaction activity
                            </h2>

                            <p className="text-slate-500 max-w-2xl">
                                Review and monitor all analyzed transactions
                                and their associated security risk.
                            </p>

                        </div>


                        {/* =========================
                            STATS
                        ========================= */}

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">


                            {/* Total */}

                            <div className="bg-[#151821] border border-slate-800 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Total
                                </p>

                                <p className="text-3xl font-bold mt-3">
                                    {transactions.length}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Analyzed
                                </p>

                            </div>


                            {/* Low */}

                            <div className="bg-[#151821] border border-slate-800 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Low Risk
                                </p>

                                <p className="text-3xl font-bold text-emerald-400 mt-3">
                                    {lowRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Normal activity
                                </p>

                            </div>


                            {/* Medium */}

                            <div className="bg-[#151821] border border-slate-800 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Medium Risk
                                </p>

                                <p className="text-3xl font-bold text-yellow-400 mt-3">
                                    {mediumRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Monitoring
                                </p>

                            </div>


                            {/* High / Critical */}

                            <div className="bg-[#151821] border border-slate-800 rounded-2xl p-5">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    High / Critical
                                </p>

                                <p className="text-3xl font-bold text-red-400 mt-3">
                                    {highCriticalRisk}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Requires attention
                                </p>

                            </div>

                        </div>


                        {/* =========================
                            SEARCH + FILTER
                        ========================= */}

                        <div className="bg-[#151821] border border-slate-800 rounded-2xl p-4 sm:p-5 mb-5">

                            <div className="flex flex-col lg:flex-row gap-4">


                                {/* Search */}

                                <div className="flex-1">

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Search transaction, location or device..."
                                        className="w-full bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition"
                                    />

                                </div>


                                {/* Risk filter */}

                                <select
                                    value={riskFilter}
                                    onChange={(e) =>
                                        setRiskFilter(e.target.value)
                                    }
                                    className="w-full lg:w-52 bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-cyan-400/50"
                                >

                                    <option value="ALL">
                                        All risk levels
                                    </option>

                                    <option value="LOW">
                                        Low
                                    </option>

                                    <option value="MEDIUM">
                                        Medium
                                    </option>

                                    <option value="HIGH">
                                        High
                                    </option>

                                    <option value="CRITICAL">
                                        Critical
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* =========================
                            TRANSACTION TABLE
                        ========================= */}

                        <div className="bg-[#151821] border border-slate-800 rounded-2xl overflow-hidden">


                            {/* =========================
                                DESKTOP TABLE
                            ========================= */}

                            <div className="hidden lg:block overflow-x-auto">

                                <table className="w-full">

                                    <thead>

                                        <tr className="border-b border-slate-800 text-left">

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Transaction
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Amount
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Location
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Device
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Payment
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Risk Score
                                            </th>

                                            <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-wider">
                                                Risk
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredTransactions.map(
                                            (transaction) => {

                                                const risk =
                                                    getRiskStyle(
                                                        transaction.riskLevel
                                                    );


                                                return (

                                                    <tr
                                                        key={transaction._id}
                                                        className="border-b border-slate-800 last:border-0 hover:bg-slate-800/20 transition"
                                                    >

                                                        {/* Transaction */}

                                                        <td className="px-6 py-5">

                                                            <p className="font-medium">
                                                                {transaction.transactionId}
                                                            </p>

                                                            <p className="text-xs text-slate-600 mt-1">
                                                                {transaction.timestamp
                                                                    ? new Date(
                                                                        transaction.timestamp
                                                                    ).toLocaleString()
                                                                    : "Unknown date"
                                                                }
                                                            </p>

                                                        </td>


                                                        {/* Amount */}

                                                        <td className="px-6 py-5 font-semibold">

                                                            ₹
                                                            {Number(
                                                                transaction.amount || 0
                                                            ).toLocaleString(
                                                                "en-IN"
                                                            )}

                                                        </td>


                                                        {/* Location */}

                                                        <td className="px-6 py-5 text-slate-400">

                                                            {transaction.location || "—"}

                                                        </td>


                                                        {/* Device */}

                                                        <td className="px-6 py-5 text-slate-400">

                                                            {transaction.deviceId || "—"}

                                                        </td>


                                                        {/* Payment */}

                                                        <td className="px-6 py-5 text-slate-400">

                                                            {transaction.paymentMethod || "—"}

                                                        </td>


                                                        {/* Risk score */}

                                                        <td className="px-6 py-5">

                                                            <span className="font-semibold">
                                                                {transaction.riskScore ?? 0}
                                                            </span>

                                                            <span className="text-slate-600">
                                                                /100
                                                            </span>

                                                        </td>


                                                        {/* Risk */}

                                                        <td className="px-6 py-5">

                                                            <span
                                                                className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${risk.bg} ${risk.text} ${risk.border}`}
                                                            >
                                                                {transaction.riskLevel || "LOW"}
                                                            </span>

                                                        </td>

                                                    </tr>

                                                );

                                            }
                                        )}

                                    </tbody>

                                </table>

                            </div>


                            {/* =========================
                                MOBILE CARDS
                            ========================= */}

                            <div className="lg:hidden">

                                {filteredTransactions.map(
                                    (transaction) => {

                                        const risk =
                                            getRiskStyle(
                                                transaction.riskLevel
                                            );


                                        return (

                                            <div
                                                key={transaction._id}
                                                className="p-5 border-b border-slate-800 last:border-0"
                                            >


                                                {/* Card header */}

                                                <div className="flex items-start justify-between gap-4 mb-5">

                                                    <div className="min-w-0">

                                                        <p className="font-semibold truncate">
                                                            {transaction.transactionId}
                                                        </p>

                                                        <p className="text-xs text-slate-600 mt-1">
                                                            {transaction.timestamp
                                                                ? new Date(
                                                                    transaction.timestamp
                                                                ).toLocaleString()
                                                                : "Unknown date"
                                                            }
                                                        </p>

                                                    </div>


                                                    <span
                                                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium border ${risk.bg} ${risk.text} ${risk.border}`}
                                                    >
                                                        {transaction.riskLevel || "LOW"}
                                                    </span>

                                                </div>


                                                {/* Details */}

                                                <div className="grid grid-cols-2 gap-4">


                                                    {/* Amount */}

                                                    <div>

                                                        <p className="text-xs text-slate-600">
                                                            Amount
                                                        </p>

                                                        <p className="font-semibold mt-1">
                                                            ₹
                                                            {Number(
                                                                transaction.amount || 0
                                                            ).toLocaleString(
                                                                "en-IN"
                                                            )}
                                                        </p>

                                                    </div>


                                                    {/* Risk */}

                                                    <div>

                                                        <p className="text-xs text-slate-600">
                                                            Risk score
                                                        </p>

                                                        <p className="font-semibold mt-1">
                                                            {transaction.riskScore ?? 0}/100
                                                        </p>

                                                    </div>


                                                    {/* Location */}

                                                    <div>

                                                        <p className="text-xs text-slate-600">
                                                            Location
                                                        </p>

                                                        <p className="text-sm text-slate-300 mt-1 truncate">
                                                            {transaction.location || "—"}
                                                        </p>

                                                    </div>


                                                    {/* Device */}

                                                    <div>

                                                        <p className="text-xs text-slate-600">
                                                            Device
                                                        </p>

                                                        <p className="text-sm text-slate-300 mt-1 truncate">
                                                            {transaction.deviceId || "—"}
                                                        </p>

                                                    </div>


                                                    {/* Payment */}

                                                    <div className="col-span-2">

                                                        <p className="text-xs text-slate-600">
                                                            Payment method
                                                        </p>

                                                        <p className="text-sm text-slate-300 mt-1">
                                                            {transaction.paymentMethod || "—"}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        );

                                    }
                                )}

                            </div>


                            {/* =========================
                                EMPTY STATE
                            ========================= */}

                            {filteredTransactions.length === 0 && (

                                <div className="p-12 text-center">

                                    <div className="w-14 h-14 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-slate-500 text-xl">
                                        ?
                                    </div>

                                    <p className="text-slate-400 mt-4">
                                        No transactions found
                                    </p>

                                    <p className="text-sm text-slate-600 mt-2">
                                        Try changing your search or risk filter.
                                    </p>

                                </div>

                            )}

                        </div>


                        {/* =========================
                            RESULT COUNT
                        ========================= */}

                        <p className="text-xs text-slate-600 mt-4 text-right">

                            Showing {filteredTransactions.length} of{" "}
                            {transactions.length} transactions

                        </p>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Transactions;