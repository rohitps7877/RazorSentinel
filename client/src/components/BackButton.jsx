import { useNavigate } from "react-router-dom";

function BackButton() {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2.5 rounded-xl
            border border-slate-800
            bg-[#151820]
            text-slate-400
            hover:text-white
            hover:border-cyan-400/30
            hover:bg-cyan-400/5
            transition"
        >
            <span className="text-lg">←</span>
            Back
        </button>
    );
}

export default BackButton;