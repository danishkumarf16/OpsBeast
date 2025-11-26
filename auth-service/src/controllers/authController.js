// src/controllers/authController.js
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY || "mysecret";

// Dummy user for MVP1
const user = { username: "admin@example.com", password: "password123" };

export const login = (req, res) => {
  const { username, password } = req.body;

  // Simple dummy check
  if (username === "admin@example.com" && password === "password123") {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
    return res.json({ token });
  } else {
    return res.status(401).json({ error: "Invalid credentials" });
  }
}
