// src/pages/Health.jsx
import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import { apiFetch } from "../Api/client";

export default function Health() {
  const [health, setHealth] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const loadData = async () => {
    try {
      const data = await apiFetch("health", "/api/health");
      setHealth(data);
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
      const interval = setInterval(loadData, 30000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h2 style={{ marginBottom: 20 }}>Health Dashboard</h2>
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
        {loading ? (
          <p>Loading…</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "#fff",
                borderRadius: 8,
                boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
              }}
            >
              <thead>
                <tr style={{ background: "#f1f3f5" }}>
                  <th style={thStyle}>Service</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>CPU %</th>
                  <th style={thStyle}>Memory %</th>
                  <th style={thStyle}>Disk %</th>
                  <th style={thStyle}>Uptime</th>
                  <th style={thStyle}>Last Restart</th>
                </tr>
              </thead>
              <tbody>
                {health.map((h, idx) => (
                  <tr key={idx} style={{ borderTop: "1px solid #eee" }}>
                    <td style={tdStyle}>{h.service}</td>
                    <td
                      style={{
                        ...tdStyle,
                        color: h.status === "Healthy" ? "#28a745" : "#dc3545",
                        fontWeight: 600,
                      }}
                    >
                      {h.status}
                    </td>
                    <td style={tdStyle}>{h.cpu}</td>
                    <td style={tdStyle}>{h.memory}</td>
                    <td style={tdStyle}>{h.disk}</td>
                    <td style={tdStyle}>{h.uptime}</td>
                    <td style={tdStyle}>
                      {new Date(h.lastRestart).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "10px 14px",
  fontSize: 13,
  color: "#495057",
};

const tdStyle = {
  padding: "10px 14px",
  fontSize: 14,
};
