import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
    {
        transactionId: {
            type: String,
            required: true,
            unique: true
        },

        userId: {
            type: String,
            required: true
        },

        amount: {
            type: Number,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        deviceId: {
            type: String,
            required: true
        },

        paymentMethod: {
            type: String,
            default: "UPI"
        },

        status: {
            type: String,
            default: "pending"
        },

        // Risk information

        riskScore: {
            type: Number,
            default: 0
        },

        riskLevel: {
            type: String,
            enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
            default: "LOW"
        },

        riskFactors: {
            amount: {
                type: Number,
                default: 0
            },

            location: {
                type: Number,
                default: 0
            },

            device: {
                type: Number,
                default: 0
            },

            time: {
                type: Number,
                default: 0
            }
        },

        riskEvidence: [
            {
                type: {
                    type: String
                },

                title: {
                    type: String
                },

                description: {
                    type: String
                },

                score: {
                    type: Number
                }
            }
        ],

        velocityScore: {
            type: Number,
            default: 0
        },

        recentTransactionCount: {
            type: Number,
            default: 0
        },

        investigationStatus: {
            type: String,
            enum: [
                "NOT_REQUIRED",
                "PENDING",
                "UNDER_REVIEW",
                "CONFIRMED_FRAUD",
                "FALSE_POSITIVE"
            ],
            default: "NOT_REQUIRED"
        },

        networkScore: {
            type: Number,
            default: 0
        },

        linkedUsers: {
            type: [String],
            default: []
        },
        mlFraud: {
            type: Boolean,
            default: false
        },

        mlFraudProbability: {
            type: Number,
            default: 0
        },

        mlScore: {
            type: Number,
            default: 0
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

const Transaction = mongoose.model(
    "Transaction",
    transactionSchema
);

export default Transaction;