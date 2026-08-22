import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },

        averageTransactionAmount: {
            type: Number,
            default: 0
        },

        usualLocations: {
            type: [String],
            default: []
        },

        usualTransactionHours: {
            type: [Number],
            default: []
        },

        knownDevices: {
            type: [String],
            default: []
        },

        transactionCount: {
            type: Number,
            default: 0
        },
        linkedUsers: {
            type: [String],
            default: []
        },
        linkedDevices: {
            type: [String],
            default: []
        },
        behaviorHistory: [
            {
                transactionId: String,
                amount: Number,
                location: String,
                deviceId: String,
                riskScore: Number,
                riskLevel: String,
                timestamp: Date
            }
        ],
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

export default User;