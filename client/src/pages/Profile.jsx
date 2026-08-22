import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import BackButton from "../components/BackButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../services/api";

function Profile() {
    const { user } = useAuth();

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    // =========================
    // FETCH TRANSACTIONS
    // =========================

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/transactions",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const allTransactions =
                    response.data.transactions || [];

                // Only transactions belonging to current user
                const userTransactions =
                    allTransactions.filter(
                        (transaction) =>
                            transaction.userId === user?.userId ||
                            transaction.userId?._id === user?.userId
                    );

                setTransactions(userTransactions);

            } catch (error) {
                console.error(
                    "Failed to fetch profile transactions:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        if (user?.userId) {
            fetchTransactions();
        }
    }, [user?.userId]);


    // =========================
    // TRANSACTION COUNT
    // =========================

    const transactionCount =
        transactions.length;


    // =========================
    // AVERAGE AMOUNT
    // =========================

    const totalAmount =
        transactions.reduce(
            (total, transaction) =>
                total + Number(transaction.amount || 0),
            0
        );

    const averageAmount =
        transactionCount > 0
            ? totalAmount / transactionCount
            : 0;


    // =========================
    // USUAL LOCATIONS
    // =========================

    const usualLocations = [
        ...new Set(
            transactions
                .map((transaction) => transaction.location)
                .filter(Boolean)
        )
    ];


    // =========================
    // KNOWN DEVICES
    // =========================

    const knownDevices = [
        ...new Set(
            transactions
                .map((transaction) => transaction.deviceId)
                .filter(Boolean)
        )
    ];


    // =========================
    // USUAL TRANSACTION HOURS
    // =========================

    const usualTransactionHours = [
        ...new Set(
            transactions
                .map((transaction) => {
                    if (!transaction.timestamp) {
                        return null;
                    }

                    return new Date(
                        transaction.timestamp
                    ).getHours();
                })
                .filter(
                    (hour) =>
                        hour !== null &&
                        hour !== undefined
                )
        )
    ].sort((a, b) => a - b);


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

                        <p className="text-xs uppercase tracking-widest text-slate-500">
                            Security Center
                        </p>

                        <h1 className="text-xl font-semibold text-white">
                            Profile
                        </h1>

                    </div>


                    <div className="hidden sm:flex items-center gap-3">

                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                        <span className="text-sm text-slate-400">
                            System operational
                        </span>

                    </div>

                </header>


                {/* =========================
                    PAGE CONTENT
                ========================= */}

                <section className="p-5 sm:p-6 lg:p-10">

                    <div className="max-w-6xl mx-auto">

                        {/* Back button */}

                        <BackButton />


                        {/* =========================
                            PAGE HEADING
                        ========================= */}

                        <div className="mb-8">

                            <p className="text-cyan-400 text-sm mb-3">
                                Account information
                            </p>

                            <h2 className="text-3xl lg:text-4xl font-bold mb-2">
                                Your profile
                            </h2>

                            <p className="text-slate-500">
                                Manage your account and transaction
                                behavior information.
                            </p>

                        </div>


                        {/* =========================
                            PROFILE CARD
                        ========================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6 lg:p-8">

                            <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                                {/* Avatar */}

                                <div className="w-20 h-20 shrink-0 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-3xl font-bold text-cyan-400">

                                    {user?.name
                                        ?.charAt(0)
                                        ?.toUpperCase() || "U"}

                                </div>


                                {/* User information */}

                                <div className="min-w-0">

                                    <h3 className="text-2xl font-bold break-words">
                                        {user?.name || "User"}
                                    </h3>

                                    <p className="text-slate-500 mt-1 break-all">
                                        {user?.email || "user@example.com"}
                                    </p>


                                    <div className="flex flex-wrap gap-2 mt-3">

                                        <span className="px-3 py-1 rounded-full text-xs bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                                            {user?.role || "user"}
                                        </span>

                                        <span className="px-3 py-1 rounded-full text-xs bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">
                                            Account Protected
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            DETAILS
                        ========================= */}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">


                            {/* =========================
                                ACCOUNT DETAILS
                            ========================= */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <h3 className="text-lg font-semibold mb-6">
                                    Account details
                                </h3>


                                <div className="space-y-4">


                                    {/* User ID */}

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-4">

                                        <span className="text-slate-500">
                                            User ID
                                        </span>

                                        <span className="text-slate-200 break-all">
                                            {user?.userId || "USER001"}
                                        </span>

                                    </div>


                                    {/* Name */}

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-4">

                                        <span className="text-slate-500">
                                            Name
                                        </span>

                                        <span className="text-slate-200">
                                            {user?.name || "User"}
                                        </span>

                                    </div>


                                    {/* Email */}

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-4">

                                        <span className="text-slate-500">
                                            Email
                                        </span>

                                        <span className="text-slate-200 break-all sm:text-right">
                                            {user?.email ||
                                                "user@example.com"}
                                        </span>

                                    </div>


                                    {/* Role */}

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                                        <span className="text-slate-500">
                                            Role
                                        </span>

                                        <span className="text-slate-200">
                                            {user?.role || "user"}
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* =========================
                                TRANSACTION BEHAVIOR
                            ========================= */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <h3 className="text-lg font-semibold mb-6">
                                    Transaction behavior
                                </h3>


                                {loading ? (

                                    <div className="text-sm text-slate-500">
                                        Loading transaction behavior...
                                    </div>

                                ) : (

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">


                                        {/* Transactions */}

                                        <div className="bg-[#11141b] border border-slate-800 rounded-xl p-5">

                                            <p className="text-xs text-slate-500 uppercase tracking-wide">
                                                Transactions
                                            </p>

                                            <p className="text-3xl font-bold mt-3">
                                                {transactionCount}
                                            </p>

                                            <p className="text-xs text-slate-600 mt-2">
                                                Total analyzed
                                            </p>

                                        </div>


                                        {/* Average amount */}

                                        <div className="bg-[#11141b] border border-slate-800 rounded-xl p-5">

                                            <p className="text-xs text-slate-500 uppercase tracking-wide">
                                                Average amount
                                            </p>

                                            <p className="text-2xl font-bold mt-3 break-words">

                                                ₹
                                                {averageAmount.toLocaleString(
                                                    "en-IN",
                                                    {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2
                                                    }
                                                )}

                                            </p>

                                            <p className="text-xs text-slate-600 mt-2">
                                                Typical transaction
                                            </p>

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>


                        {/* =========================
                            BEHAVIOR INFORMATION
                        ========================= */}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">


                            {/* =========================
                                USUAL LOCATIONS
                            ========================= */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <h3 className="text-lg font-semibold">
                                    Usual locations
                                </h3>

                                <p className="text-sm text-slate-600 mt-1">
                                    Locations associated with your normal
                                    activity.
                                </p>


                                <div className="flex flex-wrap gap-2 mt-5">

                                    {loading ? (

                                        <p className="text-sm text-slate-600">
                                            Loading...
                                        </p>

                                    ) : usualLocations.length > 0 ? (

                                        usualLocations.map(
                                            (location) => (

                                                <span
                                                    key={location}
                                                    className="px-3 py-2 rounded-lg bg-[#11141b] border border-slate-800 text-sm text-slate-300"
                                                >
                                                    {location}
                                                </span>

                                            )
                                        )

                                    ) : (

                                        <p className="text-sm text-slate-600">
                                            No locations recorded yet.
                                        </p>

                                    )}

                                </div>

                            </div>


                            {/* =========================
                                KNOWN DEVICES
                            ========================= */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <h3 className="text-lg font-semibold">
                                    Known devices
                                </h3>

                                <p className="text-sm text-slate-600 mt-1">
                                    Devices associated with your activity.
                                </p>


                                <div className="space-y-3 mt-5">

                                    {loading ? (

                                        <p className="text-sm text-slate-600">
                                            Loading...
                                        </p>

                                    ) : knownDevices.length > 0 ? (

                                        knownDevices.map(
                                            (device) => (

                                                <div
                                                    key={device}
                                                    className="flex items-center gap-3 p-3 rounded-xl bg-[#11141b] border border-slate-800"
                                                >

                                                    <div className="w-9 h-9 shrink-0 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                                                        ◉
                                                    </div>

                                                    <span className="text-sm text-slate-300 break-all">
                                                        {device}
                                                    </span>

                                                </div>

                                            )
                                        )

                                    ) : (

                                        <p className="text-sm text-slate-600">
                                            No devices recorded yet.
                                        </p>

                                    )}

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            USUAL TRANSACTION HOURS
                        ========================= */}

                        <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6 mt-6">

                            <h3 className="text-lg font-semibold">
                                Usual transaction hours
                            </h3>

                            <p className="text-sm text-slate-600 mt-1">
                                Hours where your transaction activity is
                                commonly observed.
                            </p>


                            <div className="flex flex-wrap gap-3 mt-5">

                                {loading ? (

                                    <p className="text-sm text-slate-600">
                                        Loading...
                                    </p>

                                ) : usualTransactionHours.length > 0 ? (

                                    usualTransactionHours.map(
                                        (hour) => (

                                            <div
                                                key={hour}
                                                className="px-4 py-3 rounded-xl bg-[#11141b] border border-slate-800"
                                            >

                                                <p className="text-lg font-semibold text-cyan-400">
                                                    {hour}:00
                                                </p>

                                                <p className="text-xs text-slate-600 mt-1">
                                                    Usual activity
                                                </p>

                                            </div>

                                        )
                                    )

                                ) : (

                                    <p className="text-sm text-slate-600">
                                        No transaction hours recorded yet.
                                    </p>

                                )}

                            </div>

                        </div>


                        {/* =========================
                            TRANSACTION SUMMARY
                        ========================= */}

                        {!loading && transactionCount > 0 && (

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6 mt-6">

                                <h3 className="text-lg font-semibold">
                                    Transaction summary
                                </h3>

                                <p className="text-sm text-slate-600 mt-1">
                                    Overview of your analyzed transactions.
                                </p>


                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">


                                    {/* Total amount */}

                                    <div className="bg-[#11141b] border border-slate-800 rounded-xl p-5">

                                        <p className="text-xs text-slate-500 uppercase">
                                            Total amount
                                        </p>

                                        <p className="text-xl font-bold mt-3">
                                            ₹
                                            {totalAmount.toLocaleString(
                                                "en-IN",
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                }
                                            )}
                                        </p>

                                    </div>


                                    {/* Locations */}

                                    <div className="bg-[#11141b] border border-slate-800 rounded-xl p-5">

                                        <p className="text-xs text-slate-500 uppercase">
                                            Locations
                                        </p>

                                        <p className="text-3xl font-bold mt-3">
                                            {usualLocations.length}
                                        </p>

                                    </div>


                                    {/* Devices */}

                                    <div className="bg-[#11141b] border border-slate-800 rounded-xl p-5">

                                        <p className="text-xs text-slate-500 uppercase">
                                            Devices
                                        </p>

                                        <p className="text-3xl font-bold mt-3">
                                            {knownDevices.length}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Profile;