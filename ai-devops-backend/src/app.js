import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import logRoutes from "./routes/logsRoutes.js";
import metricRoutes from "./routes/metricsRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import dockerRoutes from "./routes/dockerRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", dockerRoutes);
app.use("/api", authRoutes);
app.use("/api", logRoutes);
app.use("/api", metricRoutes);
app.use("/api", healthRoutes);


export default app;
