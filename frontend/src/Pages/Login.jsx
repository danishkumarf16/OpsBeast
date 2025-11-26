import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../Api/client";
import { useAuth } from "../Auth/useAuth";   // 👈 named import

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    try {
      // ✅ Direct backend call (Auth Service on port 5001)
      const data = await apiFetch("auth", "/api/login", {
        method: "POST",
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      });

      if (data.token) {
        localStorage.setItem("token", data.token);
        login(data.token);
        navigate("/overview");
      } else {
        setErr("Invalid credentials");
      }
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ marginBottom: 20 }}>
          <img src="/src/assets/logo.png" alt="DaniTech Logo" style={{ height: 120 }} />
        </div>
        <h2 style={{ marginBottom: 24, color: "#343a40" }}>Welcome to DaniTech</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <button type="submit" disabled={loading} style={btnStyle}>
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>
        {err && <p style={{ color: "red", marginTop: 12 }}>{err}</p>}
      </div>
    </div>
  );
}

const pageStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  background: "#f4f6f8",
};

const cardStyle = {
  background: "#fff",
  padding: 40,
  borderRadius: 16,
  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
  width: 400,
  textAlign: "center",
};

const inputStyle = {
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #ddd",
  fontSize: 14,
  outline: "none",
};

const btnStyle = {
  padding: "12px 14px",
  borderRadius: 8,
  border: "none",
  background: "#343a40",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  transition: "background 0.3s",
};
