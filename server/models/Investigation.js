import mongoose from "mongoose";


const investigationSchema = new mongoose.Schema(
    {

        // ==================================================
        // TRANSACTION INFORMATION
        // ==================================================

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
            default: 0
        },

        location: {
            type: String,
            default: ""
        },

        deviceId: {
            type: String,
            default: ""
        },

        paymentMethod: {
            type: String,
            default: "UPI"
        },


        // ==================================================
        // RISK INFORMATION
        // ==================================================

        riskScore: {
            type: Number,
            required: true
        },

        riskLevel: {
            type: String,
            enum: [
                "LOW",
                "MEDIUM",
                "HIGH",
                "CRITICAL"
            ],
            required: true
        },


        // ==================================================
        // RISK FACTORS
        // ==================================================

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
            },

            velocity: {
                type: Number,
                default: 0
            },

            network: {
                type: Number,
                default: 0
            }

        },


        // ==================================================
        // NETWORK
        // ==================================================

        linkedUsers: {
            type: [String],
            default: []
        },


        // ==================================================
        // INVESTIGATION STATUS
        // ==================================================

        status: {
            type: String,

            enum: [
                "PENDING",
                "APPROVED",
                "REJECTED"
            ],

            default: "PENDING"
        },


        // ==================================================
        // ADMIN DECISION
        // ==================================================

        decision: {
            type: String,
            default: null
        },


        notes: {
            type: String,
            default: ""
        }

    },

    {
        timestamps: true
    }
);


const Investigation =
    mongoose.model(
        "Investigation",
        investigationSchema
    );


export default Investigation;