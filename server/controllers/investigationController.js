import Investigation from "../models/Investigation.js";
import Transaction from "../models/Transaction.js";


// ======================================================
// GET ALL INVESTIGATIONS
// ======================================================

const getInvestigations = async (req, res) => {

    try {

        const investigations =
            await Investigation
                .find()
                .sort({
                    createdAt: -1
                });


        return res.status(200).json({

            success: true,

            count:
                investigations.length,

            investigations

        });

    } catch (error) {

        console.error(
            "Get investigations error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error"

        });

    }

};


// ======================================================
// GET PENDING INVESTIGATIONS
// ======================================================

const getPendingInvestigations = async (
    req,
    res
) => {

    try {

        const investigations =
            await Investigation
                .find({
                    status: "PENDING"
                })
                .sort({
                    createdAt: -1
                });


        return res.status(200).json({

            success: true,

            count:
                investigations.length,

            investigations

        });

    } catch (error) {

        console.error(
            "Get pending investigations error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error"

        });

    }

};


// ======================================================
// GET SINGLE INVESTIGATION
// ======================================================

const getInvestigationById = async (
    req,
    res
) => {

    try {

        const investigation =
            await Investigation.findById(
                req.params.id
            );


        if (!investigation) {

            return res.status(404).json({

                success: false,

                message:
                    "Investigation not found"

            });

        }


        return res.status(200).json({

            success: true,

            investigation

        });

    } catch (error) {

        console.error(
            "Get investigation error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error"

        });

    }

};


// ======================================================
// UPDATE INVESTIGATION DECISION
// ======================================================

const updateInvestigationDecision = async (
    req,
    res
) => {

    try {

        const {
            status,
            decision,
            notes
        } = req.body;


        // ==================================================
        // VALIDATION
        // ==================================================

        if (!status || !decision) {

            return res.status(400).json({

                success: false,

                message:
                    "Status and decision are required"

            });

        }


        if (
            ![
                "APPROVED",
                "REJECTED"
            ].includes(status)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid investigation status"

            });

        }


        if (
            ![
                "LEGITIMATE",
                "FRAUD"
            ].includes(decision)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid decision"

            });

        }


        // ==================================================
        // FIND INVESTIGATION
        // ==================================================

        const investigation =
            await Investigation.findById(
                req.params.id
            );


        if (!investigation) {

            return res.status(404).json({

                success: false,

                message:
                    "Investigation not found"

            });

        }


        // ==================================================
        // PREVENT DOUBLE DECISION
        // ==================================================

        if (
            investigation.status !==
            "PENDING"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Investigation has already been decided"

            });

        }


        // ==================================================
        // UPDATE INVESTIGATION
        // ==================================================

        investigation.status =
            status;


        investigation.decision =
            decision;


        investigation.notes =
            notes || "";


        await investigation.save();


        // ==================================================
        // UPDATE ORIGINAL TRANSACTION
        // ==================================================

        const transaction =
            await Transaction.findOne({

                transactionId:
                    investigation.transactionId

            });


        if (transaction) {

            if (decision === "FRAUD") {

                transaction.investigationStatus =
                    "CONFIRMED_FRAUD";

            } else {

                transaction.investigationStatus =
                    "FALSE_POSITIVE";

            }


            await transaction.save();

        }


        // ==================================================
        // RESPONSE
        // ==================================================

        return res.status(200).json({

            success: true,

            message:
                "Investigation updated successfully",

            investigation

        });

    } catch (error) {

        console.error(
            "Update investigation error:",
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


export {
    getInvestigations,
    getPendingInvestigations,
    getInvestigationById,
    updateInvestigationDecision
};