const generateRiskEvidence = ({
    transaction,
    riskFactors,
    velocityScore,
    networkScore,
    linkedUsers
}) => {

    const evidence = [];

    // Amount
    if (riskFactors.amount > 0) {
        evidence.push({
            type: "AMOUNT",
            title: "Unusually high transaction",
            description:
                `Transaction amount ₹${transaction.amount} appears higher than the user's normal activity.`,
            score: riskFactors.amount
        });
    }

    // Location
    if (riskFactors.location > 0) {
        evidence.push({
            type: "LOCATION",
            title: "Unusual location",
            description:
                `Transaction occurred from ${transaction.location}, which is outside the user's usual activity pattern.`,
            score: riskFactors.location
        });
    }

    // Device
    if (riskFactors.device > 0) {
        evidence.push({
            type: "DEVICE",
            title: "Unknown device",
            description:
                `Transaction was made using device ${transaction.deviceId}, which is not recognized for this user.`,
            score: riskFactors.device
        });
    }

    // Time
    if (riskFactors.time > 0) {
        evidence.push({
            type: "TIME",
            title: "Unusual transaction time",
            description:
                "Transaction occurred at an unusual time compared with the user's normal activity.",
            score: riskFactors.time
        });
    }

    // Velocity
    if (velocityScore > 0) {
        evidence.push({
            type: "VELOCITY",
            title: "Rapid transaction activity",
            description:
                "Multiple transactions were detected within a short period of time.",
            score: velocityScore
        });
    }

    // Network
    if (networkScore > 0) {
        evidence.push({
            type: "NETWORK",
            title: "Suspicious account network",
            description:
                `${linkedUsers.length} other user account(s) are connected through related transaction activity.`,
            score: networkScore
        });
    }

    return evidence;
};

export default generateRiskEvidence;