import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    createUser,
    getUsers,
    getUserById
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);

router.get("/", getUsers);

router.get("/:userId", protect, getUserById);

export default router;