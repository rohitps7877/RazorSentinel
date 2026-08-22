import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

const updateBehaviorProfile = async (
    userId,
    currentTransaction = null
) => {
    try {

        const transactions = await Transaction.find({
            userId,
            riskLevel: {
                $in: ["LOW", "MEDIUM"]
            }
        });

        if (transactions.length === 0) {
            return;
        }

        const totalAmount = transactions.reduce(
            (sum, transaction) =>
                sum + transaction.amount,
            0
        );

        const averageAmount =
            totalAmount / transactions.length;

        const locations = [
            ...new Set(
                transactions.map(
                    transaction =>
                        transaction.location
                )
            )
        ];

        const devices = [
            ...new Set(
                transactions.map(
                    transaction =>
                        transaction.deviceId
                )
            )
        ];

        const hours = [
            ...new Set(
                transactions.map(transaction =>
                    new Date(
                        transaction.timestamp
                    ).getHours()
                )
            )
        ];

        const user = await User.findOne({
            userId
        });

        if (!user) {
            throw new Error("User not found");
        }

        user.averageTransactionAmount =
            Number(averageAmount.toFixed(2));

        user.usualLocations =
            locations;

        user.usualTransactionHours =
            hours;

        user.knownDevices =
            devices;

        user.transactionCount =
            transactions.length;

        // =========================
        // BEHAVIOR HISTORY
        // =========================

        if (!user.behaviorHistory) {
            user.behaviorHistory = [];
        }

        if (currentTransaction) {

            const alreadyExists =
                user.behaviorHistory.some(
                    item =>
                        item.transactionId ===
                        currentTransaction.transactionId
                );

            if (!alreadyExists) {

                user.behaviorHistory.push({

                    transactionId:
                        currentTransaction.transactionId,

                    amount:
                        currentTransaction.amount,

                    location:
                        currentTransaction.location,

                    deviceId:
                        currentTransaction.deviceId,

                    riskScore:
                        currentTransaction.riskScore,

                    riskLevel:
                        currentTransaction.riskLevel,

                    timestamp:
                        currentTransaction.timestamp
                });
            }

            // Keep only latest 50 transactions
            if (user.behaviorHistory.length > 50) {

                user.behaviorHistory =
                    user.behaviorHistory.slice(-50);
            }
        }

        await user.save();

        return user;

    } catch (error) {

        console.error(
            "Behavior profile update failed:",
            error.message
        );

        throw error;
    }
};

export default updateBehaviorProfile;