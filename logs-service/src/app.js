import express from "express";
import cors from "cors";
import logRoutes from "./routes/logsRoutes.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", logRoutes);



export default app;
