import express from "express";

import {
    createTransaction,
    getTransactions,
    getTransactionById
} from "../controllers/transactionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// ======================================================
// CREATE TRANSACTION
// ======================================================

router.post(
    "/",
    protect,
    createTransaction
);


// ======================================================
// GET MY TRANSACTIONS
// ======================================================

router.get(
    "/",
    protect,
    getTransactions
);


// ======================================================
// GET MY SINGLE TRANSACTION
// ======================================================

router.get(
    "/:id",
    protect,
    getTransactionById
);


export default router;