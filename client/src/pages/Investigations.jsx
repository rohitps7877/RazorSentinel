import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import Sidebar from "../components/Sidebar.jsx";
import BackButton from "../components/BackButton.jsx";

import { useAuth } from "../context/AuthContext.jsx";


function Investigations() {

    const navigate = useNavigate();

    const { user } = useAuth();


    const [investigations, setInvestigations] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // ======================================================
    // CHECK ADMIN
    // ======================================================

    const isAdmin =
        user?.role === "admin";


    // ======================================================
    // FETCH INVESTIGATIONS
    // ======================================================

    const fetchInvestigations = async () => {

        try {

            setLoading(true);
            setError("");


            const token =
                localStorage.getItem("token");


            const response =
                await API.get(
                    "/investigations/pending",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


            setInvestigations(
                response.data.investigations || []
            );


        } catch (error) {

            console.error(
                "Failed to fetch investigations:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to load investigations"
            );


        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {

        fetchInvestigations();

    }, []);


    // ======================================================
    // HANDLE DECISION
    // ======================================================

    const handleDecision = async (
        investigationId,
        status,
        decision
    ) => {

        try {

            const token =
                localStorage.getItem("token");


            await API.patch(

                `/investigations/${investigationId}/decision`,

                {
                    status,

                    decision,

                    notes:
                        decision === "LEGITIMATE"
                            ? "Reviewed and marked as legitimate."
                            : "Reviewed and marked as fraudulent."
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            // Remove from pending list

            setInvestigations(
                previous =>
                    previous.filter(
                        investigation =>
                            investigation._id !==
                            investigationId
                    )
            );


        } catch (error) {

            console.error(
                "Failed to update investigation:",
                error
            );


            alert(
                error.response?.data?.message ||
                "Failed to update investigation"
            );
        }
    };


    // ======================================================
    // RISK STYLE
    // ======================================================

    const getRiskStyle = (riskLevel) => {

        if (riskLevel === "CRITICAL") {

            return "bg-red-500/10 text-red-400 border-red-500/20";
        }


        if (riskLevel === "HIGH") {

            return "bg-orange-500/10 text-orange-400 border-orange-500/20";
        }


        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    };


    // ======================================================
    // RENDER
    // ======================================================

    return (

        <div className="min-h-screen bg-[#0b0d13] text-white">

            <Sidebar />


            <main className="min-h-screen lg:ml-72 pt-16 lg:pt-0">


                {/* ==================================================
                    HEADER
                ================================================== */}

                <header className="h-20 border-b border-slate-800 flex items-center justify-between px-6 lg:px-10">

                    <div>

                        <p className="text-xs text-slate-500 tracking-widest">
                            SECURITY CENTER
                        </p>

                        <h1 className="text-xl font-semibold">
                            Investigations
                        </h1>

                    </div>


                    <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                        Security monitoring active

                    </div>

                </header>


                {/* ==================================================
                    CONTENT
                ================================================== */}

                <section className="p-5 sm:p-6 lg:p-10">

                    <div className="max-w-7xl mx-auto">


                        <BackButton />


                        {/* ==================================================
                            INTRO
                        ================================================== */}

                        <div className="mb-8">

                            <p className="text-red-400 text-sm mb-2">
                                Security investigations
                            </p>

                            <h2 className="text-3xl lg:text-4xl font-bold">
                                Review suspicious activity
                            </h2>

                            <p className="text-slate-500 mt-2 max-w-2xl">
                                Investigate transactions that require
                                manual security review.
                            </p>

                        </div>


                        {/* ==================================================
                            SUMMARY
                        ================================================== */}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">


                            {/* Pending */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Pending
                                </p>

                                <p className="text-4xl font-bold mt-3 text-red-400">
                                    {investigations.length}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Awaiting review
                                </p>

                            </div>


                            {/* High / Critical */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    High / Critical
                                </p>

                                <p className="text-4xl font-bold mt-3">
                                    {
                                        investigations.filter(
                                            item =>
                                                item.riskLevel === "HIGH" ||
                                                item.riskLevel === "CRITICAL"
                                        ).length
                                    }
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Elevated risk
                                </p>

                            </div>


                            {/* Requires Review */}

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-6">

                                <p className="text-xs text-slate-500 uppercase tracking-wider">
                                    Requires Review
                                </p>

                                <p className="text-4xl font-bold mt-3 text-yellow-400">
                                    {investigations.length}
                                </p>

                                <p className="text-xs text-slate-600 mt-2">
                                    Manual investigation
                                </p>

                            </div>

                        </div>


                        {/* ==================================================
                            ERROR
                        ================================================== */}

                        {error && (

                            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-red-400">

                                {error}

                            </div>

                        )}


                        {/* ==================================================
                            LOADING
                        ================================================== */}

                        {loading ? (

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-10 text-center">

                                <div className="w-10 h-10 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4"></div>

                                <p className="text-slate-400">
                                    Loading investigations...
                                </p>

                            </div>


                        ) : investigations.length === 0 ? (

                            /* ==================================================
                                EMPTY
                            ================================================== */

                            <div className="bg-[#151820] border border-slate-800 rounded-2xl p-10 sm:p-12 text-center">

                                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 text-2xl">
                                    ✓
                                </div>

                                <h3 className="text-xl font-semibold mt-5">
                                    No pending investigations
                                </h3>

                                <p className="text-slate-500 mt-2 max-w-md mx-auto">
                                    All suspicious transactions have been
                                    reviewed.
                                </p>

                                <button
                                    onClick={() =>
                                        navigate("/transactions")
                                    }
                                    className="mt-6 px-5 py-3 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition"
                                >
                                    View transactions
                                </button>

                            </div>


                        ) : (

                            /* ==================================================
                                INVESTIGATION LIST
                            ================================================== */

                            <div className="space-y-5">

                                {investigations.map(
                                    investigation => (

                                        <div
                                            key={
                                                investigation._id
                                            }
                                            className="bg-[#151820] border border-slate-800 rounded-2xl overflow-hidden"
                                        >


                                            {/* ==================================================
                                                CARD HEADER
                                            ================================================== */}

                                            <div className="p-5 sm:p-6 border-b border-slate-800">

                                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                                    <div>

                                                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                                                            Transaction
                                                        </p>

                                                        <h3 className="text-xl font-semibold mt-1 break-all">
                                                            {
                                                                investigation.transactionId
                                                            }
                                                        </h3>

                                                    </div>


                                                    <span
                                                        className={`px-3 py-1.5 rounded-lg text-sm font-semibold w-fit border ${getRiskStyle(
                                                            investigation.riskLevel
                                                        )}`}
                                                    >
                                                        {
                                                            investigation.riskLevel
                                                        }
                                                    </span>

                                                </div>

                                            </div>


                                            {/* ==================================================
                                                DETAILS
                                            ================================================== */}

                                            <div className="p-5 sm:p-6">


                                                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">


                                                    {/* USER */}

                                                    <div>

                                                        <p className="text-xs text-slate-500">
                                                            USER
                                                        </p>

                                                        <p className="mt-1 font-medium break-all">
                                                            {
                                                                investigation.userId
                                                            }
                                                        </p>

                                                    </div>


                                                    {/* AMOUNT */}

                                                    <div>

                                                        <p className="text-xs text-slate-500">
                                                            AMOUNT
                                                        </p>

                                                        <p className="mt-1 font-semibold">

                                                            ₹
                                                            {Number(
                                                                investigation.amount || 0
                                                            ).toLocaleString(
                                                                "en-IN"
                                                            )}

                                                        </p>

                                                    </div>


                                                    {/* LOCATION */}

                                                    <div>

                                                        <p className="text-xs text-slate-500">
                                                            LOCATION
                                                        </p>

                                                        <p className="mt-1 break-all">
                                                            {
                                                                investigation.location ||
                                                                "—"
                                                            }
                                                        </p>

                                                    </div>


                                                    {/* DEVICE */}

                                                    <div>

                                                        <p className="text-xs text-slate-500">
                                                            DEVICE
                                                        </p>

                                                        <p className="mt-1 break-all">
                                                            {
                                                                investigation.deviceId ||
                                                                "—"
                                                            }
                                                        </p>

                                                    </div>


                                                    {/* RISK SCORE */}

                                                    <div>

                                                        <p className="text-xs text-slate-500">
                                                            RISK SCORE
                                                        </p>

                                                        <p className="mt-1 font-bold text-red-400">
                                                            {
                                                                investigation.riskScore
                                                            }
                                                            /100
                                                        </p>

                                                    </div>

                                                </div>


                                                {/* ==================================================
                                                    RISK FACTORS
                                                ================================================== */}

                                                {investigation.riskFactors && (

                                                    <div className="mt-6">

                                                        <p className="text-sm font-semibold mb-3">
                                                            Risk factors
                                                        </p>


                                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">

                                                            {Object.entries(
                                                                investigation.riskFactors
                                                            ).map(
                                                                ([key, value]) => (

                                                                    <div
                                                                        key={key}
                                                                        className="bg-[#0f1218] border border-slate-800 rounded-xl p-3"
                                                                    >

                                                                        <p className="text-xs text-slate-500 capitalize">
                                                                            {
                                                                                key
                                                                            }
                                                                        </p>

                                                                        <p className="text-lg font-semibold mt-1">
                                                                            {
                                                                                String(
                                                                                    value
                                                                                )
                                                                            }
                                                                        </p>

                                                                    </div>

                                                                )
                                                            )}

                                                        </div>

                                                    </div>

                                                )}


                                                {/* ==================================================
                                                    ACTIONS
                                                ================================================== */}

                                                {isAdmin && (

                                                    <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row gap-3 sm:justify-end">


                                                        {/* FRAUD */}

                                                        <button
                                                            onClick={() =>
                                                                handleDecision(
                                                                    investigation._id,
                                                                    "REJECTED",
                                                                    "FRAUD"
                                                                )
                                                            }
                                                            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                                                        >
                                                            Mark as Fraud
                                                        </button>


                                                        {/* LEGITIMATE */}

                                                        <button
                                                            onClick={() =>
                                                                handleDecision(
                                                                    investigation._id,
                                                                    "APPROVED",
                                                                    "LEGITIMATE"
                                                                )
                                                            }
                                                            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 transition"
                                                        >
                                                            Mark as Legitimate
                                                        </button>

                                                    </div>

                                                )}


                                                {/* ==================================================
                                                    USER MESSAGE
                                                ================================================== */}

                                                {!isAdmin && (

                                                    <div className="mt-6 pt-5 border-t border-slate-800">

                                                        <p className="text-sm text-slate-500">
                                                            This transaction has been
                                                            flagged for security review.
                                                        </p>

                                                    </div>

                                                )}

                                            </div>

                                        </div>
                                    )
                                )}

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}


export default Investigations;