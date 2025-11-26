// src/middleware/authMiddleware.js
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY || "mysecret";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    jwt.verify(token, SECRET_KEY);
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
};
