import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import transactionRoutes from "./routes/TransactionRoutes.js";

// fix mongodb dns resolution issue
import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import investigationRoutes from "./routes/investigationRoutes.js";

dotenv.config();

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "RazorSentinel API is running"
    });
});

// Transaction routes
app.use("/api/transactions", transactionRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/investigations", investigationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
