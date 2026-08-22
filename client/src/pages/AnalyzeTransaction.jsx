import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import BackButton from "../components/BackButton.jsx";
import API from "../services/api";

function AnalyzeTransaction() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        transactionId: "",
        amount: "",
        location: "",
        deviceId: "",
        paymentMethod: "UPI"
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);


    // =========================
    // HANDLE INPUT
    // =========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

    };


    // =========================
    // SUBMIT TRANSACTION
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setResult(null);


        // =========================
        // VALIDATE FORM
        // =========================

        const transactionId =
            formData.transactionId?.trim();

        const amount =
            formData.amount;

        const location =
            formData.location?.trim();

        const deviceId =
            formData.deviceId?.trim();

        const paymentMethod =
            formData.paymentMethod;


        if (
            !transactionId ||
            !amount ||
            !location ||
            !deviceId ||
            !paymentMethod
        ) {

            setError(
                "Please provide all required fields."
            );

            return;
        }


        try {

            setLoading(true);


            const token =
                localStorage.getItem("token");


            // =========================
            // SEND TRANSACTION
            // =========================

            const response = await API.post(
                "/transactions",
                {
                    transactionId: transactionId,

                    amount: Number(amount),

                    location: location,

                    deviceId: deviceId,

                    paymentMethod: paymentMethod
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            console.log(
                "Transaction analysis response:",
                response.data
            );


            // =========================
            // SHOW RESULT
            // =========================

            setResult(
                response.data.transaction ||
                response.data
            );


        } catch (error) {

            console.error(
                "Transaction analysis failed:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to analyze transaction"
            );

        } finally {

            setLoading(false);

        }

    };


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


    return (

        <div className="min-h-screen bg-[#0b0d13] text-white">


            {/* =========================
                SIDEBAR
            ========================= */}

            <Sidebar />


            {/* =========================
                MAIN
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
                            Analyze Transaction
                        </h1>

                    </div>


                    <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

                        Analysis system ready

                    </div>

                </header>


                {/* =========================
                    CONTENT
                ========================= */}

                <section className="p-5 sm:p-8 lg:p-10">

                    <div className="max-w-6xl mx-auto">


                        {/* =========================
                            BACK BUTTON
                        ========================= */}

                        <BackButton />


                        {/* =========================
                            INTRO
                        ========================= */}

                        <div className="mb-8">

                            <p className="text-cyan-400 text-sm mb-2">
                                Transaction intelligence
                            </p>

                            <h2 className="text-3xl sm:text-4xl font-bold">
                                Analyze a transaction
                            </h2>

                            <p className="text-slate-500 mt-2 max-w-2xl">
                                Submit transaction information to calculate
                                its security risk and identify suspicious
                                activity.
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
                            GRID
                        ========================= */}

                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">


                            {/* =========================
                                FORM
                            ========================= */}

                            <div className="xl:col-span-2 bg-[#151821] border border-slate-800 rounded-2xl p-6 sm:p-8">


                                <div className="mb-7">

                                    <h3 className="text-xl font-semibold">
                                        Transaction details
                                    </h3>

                                    <p className="text-sm text-slate-600 mt-1">
                                        Enter the transaction information below.
                                    </p>

                                </div>


                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-5"
                                >


                                    {/* =========================
                                        TRANSACTION ID
                                    ========================= */}

                                    <div>

                                        <label className="block text-sm text-slate-400 mb-2">
                                            Transaction ID
                                        </label>

                                        <input
                                            type="text"
                                            name="transactionId"
                                            value={
                                                formData.transactionId
                                            }
                                            onChange={handleChange}
                                            placeholder="e.g. TXN001"
                                            className="w-full bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition"
                                        />

                                    </div>


                                    {/* =========================
                                        AMOUNT
                                    ========================= */}

                                    <div>

                                        <label className="block text-sm text-slate-400 mb-2">
                                            Amount
                                        </label>

                                        <div className="relative">

                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                                ₹
                                            </span>

                                            <input
                                                type="number"
                                                name="amount"
                                                value={
                                                    formData.amount
                                                }
                                                onChange={handleChange}
                                                placeholder="50000"
                                                min="0"
                                                className="w-full bg-[#0f1219] border border-slate-700 rounded-xl pl-9 pr-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition"
                                            />

                                        </div>

                                    </div>


                                    {/* =========================
                                        LOCATION
                                    ========================= */}

                                    <div>

                                        <label className="block text-sm text-slate-400 mb-2">
                                            Location
                                        </label>

                                        <input
                                            type="text"
                                            name="location"
                                            value={
                                                formData.location
                                            }
                                            onChange={handleChange}
                                            placeholder="Delhi"
                                            className="w-full bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition"
                                        />

                                    </div>


                                    {/* =========================
                                        DEVICE
                                    ========================= */}

                                    <div>

                                        <label className="block text-sm text-slate-400 mb-2">
                                            Device ID
                                        </label>

                                        <input
                                            type="text"
                                            name="deviceId"
                                            value={
                                                formData.deviceId
                                            }
                                            onChange={handleChange}
                                            placeholder="DEVICE001"
                                            className="w-full bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition"
                                        />

                                    </div>


                                    {/* =========================
                                        PAYMENT METHOD
                                    ========================= */}

                                    <div>

                                        <label className="block text-sm text-slate-400 mb-2">
                                            Payment Method
                                        </label>

                                        <select
                                            name="paymentMethod"
                                            value={
                                                formData.paymentMethod
                                            }
                                            onChange={handleChange}
                                            className="w-full bg-[#0f1219] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-cyan-400/50 transition"
                                        >

                                            <option value="UPI">
                                                UPI
                                            </option>

                                            <option value="CARD">
                                                Card
                                            </option>

                                            <option value="NET_BANKING">
                                                Net Banking
                                            </option>

                                            <option value="WALLET">
                                                Wallet
                                            </option>

                                            <option value="BANK_TRANSFER">
                                                Bank Transfer
                                            </option>

                                            <option value="CASH">
                                                Cash
                                            </option>

                                        </select>

                                    </div>


                                    {/* =========================
                                        SUBMIT BUTTON
                                    ========================= */}

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full mt-3 py-3.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    >

                                        {loading
                                            ? "Analyzing transaction..."
                                            : "Analyze Transaction"
                                        }

                                    </button>

                                </form>

                            </div>


                            {/* =========================
                                RESULT CARD
                            ========================= */}

                            <div className="bg-[#151821] border border-slate-800 rounded-2xl overflow-hidden">


                                {/* =========================
                                    RESULT HEADER
                                ========================= */}

                                <div className="p-6 border-b border-slate-800">

                                    <h3 className="text-lg font-semibold">
                                        Analysis result
                                    </h3>

                                    <p className="text-sm text-slate-600 mt-1">
                                        Security assessment
                                    </p>

                                </div>


                                {/* =========================
                                    NO RESULT
                                ========================= */}

                                {!result ? (

                                    <div className="p-8 text-center">

                                        <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl">
                                            ◇
                                        </div>

                                        <h4 className="font-semibold mt-5">
                                            Awaiting transaction
                                        </h4>

                                        <p className="text-sm text-slate-600 mt-2">
                                            Submit a transaction to see
                                            its risk assessment.
                                        </p>

                                    </div>

                                ) : (

                                    <div className="p-6">


                                        {/* =========================
                                            RISK SCORE
                                        ========================= */}

                                        <div className="text-center">

                                            <p className="text-xs text-slate-500 uppercase tracking-wider">
                                                Risk Score
                                            </p>

                                            <p className="text-6xl font-bold mt-3">

                                                {Math.round(
                                                    result.riskScore ?? 0
                                                )}

                                                <span className="text-lg text-slate-600">
                                                    /100
                                                </span>

                                            </p>

                                        </div>


                                        {/* =========================
                                            RISK LEVEL
                                        ========================= */}

                                        <div className="mt-6">

                                            {(() => {

                                                const risk =
                                                    getRiskStyle(
                                                        result.riskLevel
                                                    );

                                                return (

                                                    <div
                                                        className={`rounded-xl border p-4 text-center ${risk.bg} ${risk.border}`}
                                                    >

                                                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                                                            Risk Level
                                                        </p>

                                                        <p
                                                            className={`text-xl font-bold mt-1 ${risk.text}`}
                                                        >
                                                            {result.riskLevel || "UNKNOWN"}
                                                        </p>

                                                    </div>

                                                );

                                            })()}

                                        </div>


                                        {/* =========================
                                            ML FRAUD ANALYSIS
                                        ========================= */}

                                        {result.mlFraudProbability !== undefined && (

                                            <div className="mt-6">

                                                <p className="text-sm font-semibold mb-3">
                                                    AI Fraud Detection
                                                </p>


                                                <div className="bg-[#0f1219] border border-slate-800 rounded-xl p-4">


                                                    {/* ML Prediction */}

                                                    <div className="flex items-center justify-between gap-4">

                                                        <span className="text-sm text-slate-500">
                                                            ML Prediction
                                                        </span>

                                                        <span
                                                            className={`font-semibold text-right ${
                                                                result.mlPrediction === 1
                                                                    ? "text-red-400"
                                                                    : "text-emerald-400"
                                                            }`}
                                                        >
                                                            {result.mlPrediction === 1
                                                                ? "FRAUD DETECTED"
                                                                : "NO FRAUD"}
                                                        </span>

                                                    </div>


                                                    {/* Fraud Probability */}

                                                    <div className="flex items-center justify-between gap-4 mt-4">

                                                        <span className="text-sm text-slate-500">
                                                            Fraud Probability
                                                        </span>

                                                        <span className="font-semibold text-cyan-400">
                                                            {
                                                                (
                                                                    Number(
                                                                        result.mlFraudProbability
                                                                    ) * 100
                                                                ).toFixed(2)
                                                            }%
                                                        </span>

                                                    </div>


                                                    {/* ML Score */}

                                                    <div className="flex items-center justify-between gap-4 mt-4">

                                                        <span className="text-sm text-slate-500">
                                                            AI Risk Contribution
                                                        </span>

                                                        <span className="font-semibold text-white">
                                                            {
                                                                result.mlScore !== undefined
                                                                    ? Number(
                                                                        result.mlScore
                                                                    ).toFixed(2)
                                                                    : "0.00"
                                                            }
                                                        </span>

                                                    </div>


                                                    {/* Probability Bar */}

                                                    <div className="mt-5">

                                                        <div className="flex justify-between text-xs text-slate-600 mb-2">

                                                            <span>
                                                                Fraud probability
                                                            </span>

                                                            <span>
                                                                {
                                                                    (
                                                                        Number(
                                                                            result.mlFraudProbability
                                                                        ) * 100
                                                                    ).toFixed(1)
                                                                }%
                                                            </span>

                                                        </div>


                                                        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                                                            <div
                                                                className={`h-full rounded-full transition-all ${
                                                                    result.mlPrediction === 1
                                                                        ? "bg-red-400"
                                                                        : "bg-emerald-400"
                                                                }`}
                                                                style={{
                                                                    width: `${Math.min(
                                                                        Number(
                                                                            result.mlFraudProbability
                                                                        ) * 100,
                                                                        100
                                                                    )}%`
                                                                }}
                                                            />

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>

                                        )}


                                        {/* =========================
                                            RISK FACTORS
                                        ========================= */}

                                        {result.riskFactors && (

                                            <div className="mt-6">

                                                <p className="text-sm font-semibold mb-3">
                                                    Risk factors
                                                </p>

                                                <div className="space-y-3">

                                                    {Object.entries(
                                                        result.riskFactors
                                                    ).map(
                                                        ([key, value]) => (

                                                            <div
                                                                key={key}
                                                                className="flex items-center justify-between gap-3 bg-[#0f1219] border border-slate-800 rounded-xl px-4 py-3"
                                                            >

                                                                <span className="text-sm text-slate-500 capitalize">

                                                                    {key.replace(
                                                                        /([A-Z])/g,
                                                                        " $1"
                                                                    )}

                                                                </span>

                                                                <span className="font-semibold">

                                                                    {String(value)}

                                                                </span>

                                                            </div>

                                                        )
                                                    )}

                                                </div>

                                            </div>

                                        )}


                                        {/* =========================
                                            ML STATUS MESSAGE
                                        ========================= */}

                                        {result.mlPrediction === 1 && (

                                            <div className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4">

                                                <p className="text-sm font-semibold text-red-400">
                                                    ⚠ Suspicious transaction detected
                                                </p>

                                                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                                    The machine-learning model detected
                                                    characteristics associated with
                                                    fraudulent activity. Additional
                                                    investigation may be required.
                                                </p>

                                            </div>

                                        )}


                                        {/* =========================
                                            VIEW TRANSACTIONS
                                        ========================= */}

                                        <button
                                            onClick={() =>
                                                navigate("/transactions")
                                            }
                                            className="w-full mt-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400/30 hover:bg-cyan-400/5 transition"
                                        >
                                            View Transactions
                                        </button>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </section>

            </main>

        </div>

    );
}

export default AnalyzeTransaction;