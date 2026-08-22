const calculateRisk = (user, transaction) => {

    let amountScore = 0;
    let locationScore = 0;
    let deviceScore = 0;
    let timeScore = 0;

    // =========================
    // 1. Amount deviation
    // =========================

    const averageAmount =
        user.averageTransactionAmount || 0;

    if (averageAmount > 0) {

        const amountRatio =
            transaction.amount / averageAmount;

        if (amountRatio >= 10) {
            amountScore = 40;
        } else if (amountRatio >= 5) {
            amountScore = 30;
        } else if (amountRatio >= 3) {
            amountScore = 20;
        } else if (amountRatio >= 2) {
            amountScore = 10;
        }
    }


    // =========================
    // 2. Location deviation
    // =========================

    const usualLocations =
        user.usualLocations || [];

    // Only check location if user has history
    if (usualLocations.length > 0) {

        const knownLocation =
            usualLocations.includes(
                transaction.location
            );

        if (!knownLocation) {
            locationScore = 25;
        }
    }


    // =========================
    // 3. Device deviation
    // =========================

    const knownDevices =
        user.knownDevices || [];

    // Only check device if user has history
    if (knownDevices.length > 0) {

        const knownDevice =
            knownDevices.includes(
                transaction.deviceId
            );

        if (!knownDevice) {
            deviceScore = 25;
        }
    }


    // =========================
    // 4. Time deviation
    // =========================

    const usualTransactionHours =
        user.usualTransactionHours || [];

    // Only check time if user has history
    if (usualTransactionHours.length > 0) {

        const transactionHour =
            new Date(
                transaction.timestamp
            ).getHours();

        const knownHour =
            usualTransactionHours.includes(
                transactionHour
            );

        if (!knownHour) {
            timeScore = 10;
        }
    }


    // =========================
    // FINAL SCORE
    // =========================

    const totalScore =
        amountScore +
        locationScore +
        deviceScore +
        timeScore;


    let riskLevel = "LOW";

    if (totalScore >= 75) {

        riskLevel = "CRITICAL";

    } else if (totalScore >= 50) {

        riskLevel = "HIGH";

    } else if (totalScore >= 25) {

        riskLevel = "MEDIUM";
    }


    return {

        riskScore: totalScore,

        riskLevel,

        riskFactors: {

            amount: amountScore,

            location: locationScore,

            device: deviceScore,

            time: timeScore
        }
    };
};

export default calculateRisk;