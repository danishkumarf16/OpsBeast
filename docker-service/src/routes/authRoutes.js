// src/routes/authRoutes.js
import express from "express";
import { searchDocker } from "../controllers/dockerController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/docker", searchDocker);


// router.get("/logs", verifyToken, getLogs);
export default router;
