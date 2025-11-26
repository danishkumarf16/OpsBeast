import express from "express";
import { searchDocker } from "../controllers/dockerController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/docker/search", verifyToken, searchDocker);

export default router;
