// src/Components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const linkStyle = {
    padding: "10px 16px",
    textDecoration: "none",
    color: "#333",
    fontWeight: 500,
    borderRadius: 6,
    transition: "background 0.2s ease",
  };

  const activeStyle = {
    background: "#17a2b8",
    color: "#fff",
  };

  const handleLogout = () => {
    localStorage.removeItem("token");   // ✅ clear token
    navigate("/login");                  // ✅ redirect to auth/login page
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
        background: "#f8f9fa",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Left side links */}
      <div style={{ display: "flex", gap: 12 }}>
        <NavLink to="/overview" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}>
          Overview
        </NavLink>
        <NavLink to="/health" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}>
          Health
        </NavLink>
        <NavLink to="/logs" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}>
          Logs
        </NavLink>
        <NavLink to="/graphs" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}>
          Metrics
        </NavLink>
        <NavLink to="/docker" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}>
          Docker
        </NavLink>
      </div>

      {/* Right side logout */}
      <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          borderRadius: 6,
          border: "none",
          background: "#dc3545",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </nav>
  );
}
