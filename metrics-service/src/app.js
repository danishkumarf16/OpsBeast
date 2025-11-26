import express from "express";
import cors from "cors";
import metricRoutes from "./routes/metricsRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());



app.use("/api", metricRoutes);


export default app;
