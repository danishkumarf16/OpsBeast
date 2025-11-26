// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={container}>
      <h1 style={{ fontSize: "3rem", color: "#343a40" }}>404</h1>
      <p style={{ color: "#6c757d" }}>Oops! Page not found.</p>
      <Link to="/overview" style={linkStyle}>Go back to Dashboard</Link>
    </div>
  );
}


const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  background: "#f8f9fa",
};

const linkStyle = {
  marginTop: 20,
  padding: "10px 20px",
  background: "#343a40",
  color: "#fff",
  borderRadius: 6,
  textDecoration: "none",
};
