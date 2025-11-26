// src/pages/Overview.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../Api/client";
import Navbar from "../Components/Navbar";

export default function Overview() {
  const [health, setHealth] = useState([]);
  const [latency, setLatency] = useState([]);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const [healthRes, latencyRes, errorsRes] = await Promise.all([
        apiFetch("health", "/api/health"),             // ✅ direct health-service
        apiFetch("metrics", "/api/metrics/latency"),   // ✅ direct metrics-service
        apiFetch("metrics", "/api/metrics/errors"),    // ✅ direct metrics-service
      ]);
      setHealth(healthRes);
      setLatency(latencyRes);
      setErrors(errorsRes);
      setErr(null);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    if (autoRefresh) {
      const interval = setInterval(loadData, 30000); // ✅ auto-refresh every 30s
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const healthyCount = health.filter(h => h.status === "Healthy").length;
  const degradedCount = health.filter(h => h.status !== "Healthy").length;
  const avgLatency = latency.length
    ? Math.round(latency.reduce((acc, s) => acc + Number(s.latency || 0), 0) / latency.length)
    : 0;
  const totalErrors = errors.length
    ? errors.reduce((acc, s) => acc + Number(s.errors || 0), 0)
    : 0;

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h2 style={{ marginBottom: 20 }}>Overview</h2>
        <button
          onClick={() => setAutoRefresh(!autoRefresh)}
          style={{
            marginBottom: 20,
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            background: autoRefresh ? "#28a745" : "#6c757d",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {autoRefresh ? "Auto-refresh ON" : "Auto-refresh OFF"}
        </button>

        {err && <p style={{ color: "red" }}>{err}</p>}
        {loading ? <p>Loading…</p> : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginBottom: 24 }}>
              <Card title="Healthy services" value={healthyCount} accent="#28a745" onClick={() => navigate("/health")} />
              <Card title="Degraded services" value={degradedCount} accent="#ffc107" onClick={() => navigate("/health")} />
              <Card title="Average latency (ms)" value={avgLatency} accent="#17a2b8" onClick={() => navigate("/graphs")} />
              <Card title="Total errors" value={totalErrors} accent="#dc3545" onClick={() => navigate("/graphs")} />
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8 }}>
              <thead>
                <tr style={{ background: "#fafafa" }}>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Uptime</th>
                  <th>Latency</th>
                  <th>Last checked</th>
                </tr>
              </thead>
              <tbody>
                {health.map((h, idx) => (
                  <tr key={idx} style={{ borderTop: "1px solid #eee" }}>
                    <td>{h.service}</td>
                    <td style={{ color: h.status === "Healthy" ? "#28a745" : "#dc3545" }}>{h.status}</td>
                    <td>{h.uptime}</td>
                    <td>{h.latency}</td>
                    <td>{new Date(h.lastChecked).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

function Card({ title, value, accent, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
        borderTop: `4px solid ${accent}`,
        cursor: "pointer",
        transition: "transform 0.2s ease",
      }}
    >
      <div style={{ color: "#555", fontSize: 14 }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
