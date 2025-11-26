// src/routes/logRoutes.js
import express from "express";
import { getLogs } from "../controllers/logsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/logs", verifyToken, getLogs);

export default router;
