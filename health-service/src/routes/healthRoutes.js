// src/routes/healthRoutes.js
import express from "express";
import { getHealth } from "../controllers/healthController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/health", verifyToken, getHealth);

export default router;
