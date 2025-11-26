import express from "express";
import { createProxyMiddleware as proxy } from "http-proxy-middleware";

const app = express();

app.use("/api/login", proxy({ target: "http://localhost:5001", changeOrigin: true }));
app.use("/api/logs", proxy({ target: "http://localhost:5002", changeOrigin: true }));
app.use("/api/metrics", proxy({ target: "http://localhost:5003", changeOrigin: true }));
app.use("/api/health", proxy({ target: "http://localhost:5004/api/health", changeOrigin: true }));

