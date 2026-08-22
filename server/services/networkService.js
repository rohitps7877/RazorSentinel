import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

const analyzeNetwork = async (userId, deviceId) => {
    try {

        // Find other users who used this device
        const relatedTransactions =
            await Transaction.find({
                deviceId,
                userId: {
                    $ne: userId
                }
            });

        // Extract unique users
        const linkedUsers = [
            ...new Set(
                relatedTransactions.map(
                    transaction => transaction.userId
                )
            )
        ];

        // Calculate network risk
        let networkScore = 0;

        if (linkedUsers.length >= 3) {
            networkScore = 25;
        } else if (linkedUsers.length === 2) {
            networkScore = 20;
        } else if (linkedUsers.length === 1) {
            networkScore = 10;
        }

        return {
            networkScore,
            linkedUsers
        };

    } catch (error) {

        console.error(
            "Network analysis failed:",
            error.message
        );

        throw error;
    }
};

export default analyzeNetwork;