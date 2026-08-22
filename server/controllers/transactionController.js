import Transaction from "../models/Transaction.js";
import updateBehaviorProfile from "../services/behaviorService.js";
import User from "../models/User.js";
import calculateRisk from "../services/riskService.js";
import calculateVelocity from "../services/velocityService.js";
import analyzeNetwork from "../services/networkService.js";
import Investigation from "../models/Investigation.js";
import generateRiskEvidence from "../services/evidenceService.js";
import predictFraud from "../services/mlService.js";


// ======================================================
// CREATE TRANSACTION
// ======================================================

const createTransaction = async (req, res) => {
    try {

        // =========================
        // LOGGED-IN USER
        // =========================

        const userId = req.user.userId;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required"
            });
        }


        // =========================
        // REQUEST DATA
        // =========================

        const {
            transactionId,
            amount,
            location,
            deviceId,
            paymentMethod
        } = req.body;


        // =========================
        // VALIDATION
        // =========================

        if (
            !transactionId ||
            amount === undefined ||
            amount === null ||
            !location ||
            !deviceId
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }


        const numericAmount = Number(amount);

        if (
            Number.isNaN(numericAmount) ||
            numericAmount < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Amount must be a valid number"
            });
        }


        // =========================
        // DUPLICATE CHECK
        // =========================

        const existingTransaction =
            await Transaction.findOne({
                transactionId
            });

        if (existingTransaction) {
            return res.status(400).json({
                success: false,
                message: "Transaction already exists"
            });
        }


        // =========================
        // FIND USER
        // =========================

        const user = await User.findOne({
            userId
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        // =========================
        // TRANSACTION DATA
        // =========================

        const transactionData = {
            transactionId,
            userId,
            amount: numericAmount,
            location,
            deviceId,
            paymentMethod: paymentMethod || "UPI",
            timestamp: new Date()
        };


        // ==================================================
        // 1. RULE BASED RISK
        // ==================================================

        const riskResult =
            calculateRisk(
                user,
                transactionData
            );


        // ==================================================
        // 2. VELOCITY ANALYSIS
        // ==================================================

        const velocityResult =
            await calculateVelocity(userId);


        // ==================================================
        // 3. NETWORK ANALYSIS
        // ==================================================

        const networkResult =
            await analyzeNetwork(
                userId,
                deviceId
            );


        // ==================================================
        // 4. ML PREDICTION
        // ==================================================

        const currentHour =
            new Date().getHours();


        const newDevice =
            user.knownDevices?.includes(deviceId)
                ? 0
                : 1;


        const locationChanged =
            user.usualLocations?.includes(location)
                ? 0
                : 1;


        const transactionsLastHour =
            velocityResult.recentTransactionCount || 0;


        const averageAmount =
            user.averageTransactionAmount || 0;


        const networkScore =
            networkResult.networkScore || 0;


        const mlResult =
            await predictFraud({

                amount: numericAmount,

                hour: currentHour,

                newDevice,

                locationChanged,

                transactionsLastHour,

                averageAmount,

                networkScore

            });


        console.log(
            "ML Prediction:",
            mlResult
        );


        // ==================================================
        // 5. RULE BASED SCORE
        // ==================================================

        const ruleBasedScore =
            Math.min(

                (riskResult.riskScore || 0) +
                (velocityResult.velocityScore || 0) +
                (networkResult.networkScore || 0),

                100

            );


        // ==================================================
        // 6. ML SCORE
        // ==================================================

        const mlScore =
            (mlResult.fraudProbability || 0) * 30;


        // ==================================================
        // 7. FINAL HYBRID SCORE
        // ==================================================

        const finalRiskScore =
            Math.min(

                Math.round(
                    ruleBasedScore * 0.7 +
                    mlScore
                ),

                100

            );


        // ==================================================
        // 8. RISK LEVEL
        // ==================================================

        const riskLevel =
            finalRiskScore >= 80
                ? "CRITICAL"
                : finalRiskScore >= 50
                    ? "HIGH"
                    : finalRiskScore >= 25
                        ? "MEDIUM"
                        : "LOW";


        // ==================================================
        // 9. INVESTIGATION STATUS
        // ==================================================

        const investigationStatus =
            finalRiskScore >= 50
                ? "PENDING"
                : "NOT_REQUIRED";


        // ==================================================
        // 10. RISK EVIDENCE
        // ==================================================

        const riskEvidence =
            generateRiskEvidence({

                transaction:
                    transactionData,

                riskFactors:
                    riskResult.riskFactors || {},

                velocityScore:
                    velocityResult.velocityScore || 0,

                networkScore:
                    networkResult.networkScore || 0,

                linkedUsers:
                    networkResult.linkedUsers || []

            });


        // ==================================================
        // 11. SAVE TRANSACTION
        // ==================================================

        const transaction =
            await Transaction.create({

                ...transactionData,

                riskScore:
                    finalRiskScore,

                riskLevel,

                riskFactors: {

                    amount:
                        riskResult.riskFactors?.amount || 0,

                    location:
                        riskResult.riskFactors?.location || 0,

                    device:
                        riskResult.riskFactors?.device || 0,

                    time:
                        riskResult.riskFactors?.time || 0

                },

                riskEvidence,

                velocityScore:
                    velocityResult.velocityScore || 0,

                recentTransactionCount:
                    velocityResult.recentTransactionCount || 0,

                networkScore:
                    networkResult.networkScore || 0,

                linkedUsers:
                    networkResult.linkedUsers || [],

                investigationStatus,

                mlFraud:
                    mlResult.fraud === 1,

                mlFraudProbability:
                    mlResult.fraudProbability || 0,

                mlScore,

                mlPrediction:
                    mlResult.fraud

            });


        // ==================================================
        // 12. UPDATE BEHAVIOR PROFILE
        // ==================================================

        await updateBehaviorProfile(
            userId,
            transaction
        );


        // ==================================================
        // 13. CREATE INVESTIGATION
        // ==================================================

        if (finalRiskScore >= 50) {

            await Investigation.create({

                transactionId:
                    transaction.transactionId,

                userId:
                    transaction.userId,

                amount:
                    transaction.amount,

                location:
                    transaction.location,

                deviceId:
                    transaction.deviceId,

                paymentMethod:
                    transaction.paymentMethod,

                riskScore:
                    transaction.riskScore,

                riskLevel:
                    transaction.riskLevel,

                riskFactors: {

                    amount:
                        riskResult.riskFactors?.amount || 0,

                    location:
                        riskResult.riskFactors?.location || 0,

                    device:
                        riskResult.riskFactors?.device || 0,

                    time:
                        riskResult.riskFactors?.time || 0,

                    velocity:
                        velocityResult.velocityScore || 0,

                    network:
                        networkResult.networkScore || 0

                },

                linkedUsers:
                    networkResult.linkedUsers || [],

                status: "PENDING"

            });

        }


        // ==================================================
        // RESPONSE
        // ==================================================

        return res.status(201).json({

            success: true,

            message:
                "Transaction analyzed successfully",

            transaction

        });


    } catch (error) {

        console.error(
            "Create transaction error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message ||
                "Server error"

        });

    }
};


// ======================================================
// GET ALL TRANSACTIONS
// ======================================================

const getTransactions = async (req, res) => {

    try {

        const userId =
            req.user.userId;


        const transactions =
            await Transaction
                .find({ userId })
                .sort({ createdAt: -1 });


        return res.status(200).json({

            success: true,

            count:
                transactions.length,

            transactions

        });

    } catch (error) {

        console.error(
            "Get transactions error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error"

        });

    }
};


// ======================================================
// GET SINGLE TRANSACTION
// ======================================================

const getTransactionById = async (req, res) => {

    try {

        const userId =
            req.user.userId;


        const transaction =
            await Transaction.findOne({

                _id:
                    req.params.id,

                userId

            });


        if (!transaction) {

            return res.status(404).json({

                success: false,

                message:
                    "Transaction not found"

            });

        }


        return res.status(200).json({

            success: true,

            transaction

        });

    } catch (error) {

        console.error(
            "Get transaction error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error"

        });

    }
};


export {
    createTransaction,
    getTransactions,
    getTransactionById
};