// src/routes/authRoutes.js
import express from "express";
import { login } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/login", login);


// router.get("/logs", verifyToken, getLogs);
export default router;
