// src/routes/metricRoutes.js
import express from "express";
import { getLatency, getErrors, getUptime } from "../controllers/metricsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/metrics/latency", verifyToken, getLatency);
router.get("/metrics/errors", verifyToken, getErrors);
router.get("/metrics/uptime", verifyToken, getUptime);

export default router;
