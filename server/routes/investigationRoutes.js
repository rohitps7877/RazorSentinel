import express from "express";

import {
    getInvestigations,
    getPendingInvestigations,
    getInvestigationById,
    updateInvestigationDecision
} from "../controllers/investigationController.js";

import {
    protect,
    adminOnly
} from "../middleware/authMiddleware.js";


const router = express.Router();


// ======================================================
// ALL INVESTIGATIONS
// ======================================================

router.get(
    "/",
    protect,
    adminOnly,
    getInvestigations
);


// ======================================================
// PENDING INVESTIGATIONS
// ======================================================

router.get(
    "/pending",
    protect,
    adminOnly,
    getPendingInvestigations
);


// ======================================================
// SINGLE INVESTIGATION
// ======================================================

router.get(
    "/:id",
    protect,
    adminOnly,
    getInvestigationById
);


// ======================================================
// ADMIN DECISION
// ======================================================

router.patch(
    "/:id/decision",
    protect,
    adminOnly,
    updateInvestigationDecision
);


export default router;