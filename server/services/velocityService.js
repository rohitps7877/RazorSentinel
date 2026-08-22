import Transaction from "../models/Transaction.js";

const calculateVelocity = async (userId) => {
    try {
        // Current time
        const now = new Date();

        // Five minutes ago
        const fiveMinutesAgo =
            new Date(now.getTime() - 5 * 60 * 1000);

        // Find recent transactions
        const recentTransactions =
            await Transaction.find({
                userId,
                timestamp: {
                    $gte: fiveMinutesAgo,
                    $lte: now
                }
            });

        const recentTransactionCount =
            recentTransactions.length;

        let velocityScore = 0;

        if (recentTransactionCount >= 5) {
            velocityScore = 25;
        } else if (recentTransactionCount >= 4) {
            velocityScore = 20;
        } else if (recentTransactionCount >= 3) {
            velocityScore = 15;
        } else if (recentTransactionCount >= 2) {
            velocityScore = 10;
        }

        return {
            velocityScore,
            recentTransactionCount
        };

    } catch (error) {
        console.error(
            "Velocity calculation failed:",
            error.message
        );

        throw error;
    }
};

export default calculateVelocity;