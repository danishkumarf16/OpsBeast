// src/pages/Graphs.jsx
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
} from "chart.js";
import Navbar from "../Components/Navbar";
import { apiFetch } from "../Api/client";

// ✅ Register once
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale
);

export default function Graphs() {
  const [latency, setLatency] = useState([]);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [latencyRes, errorsRes] = await Promise.all([
        apiFetch("metrics", "/api/metrics/latency"),
        apiFetch("metrics", "/api/metrics/errors"),
      ]);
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
  }, []);

  const latencyChart = {
    labels: latency.map(l => new Date(l.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: "Latency (ms)",
        data: latency.map(l => l.latency),
        borderColor: "#17a2b8",
        backgroundColor: "rgba(23,162,184,0.2)",
        fill: true,
      },
    ],
  };

  const errorsChart = {
    labels: errors.map(e => new Date(e.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: "Errors",
        data: errors.map(e => e.errors),
        borderColor: "#dc3545",
        backgroundColor: "rgba(220,53,69,0.2)",
        fill: true,
      },
    ],
  };
  const progressChar = {
    labels: errors.map(e => new Date(e.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: "Progress",
        data: errors.map(e => e.errors),
        borderColor: "#22a153ff",
        backgroundColor: "rgba(220,53,69,0.2)",
        fill: true,
      },
    ],
  };
  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h2>Graphs</h2>

        {err && <p style={{ color: "red" }}>{err}</p>}
        {loading ? (
          <p>Loading graphs…</p>
        ) : (
          <>
            {/* Latency Chart */}
            {/* <div style={{ marginBottom: 30, height: "220px", width: "400px" }}>
              <Line
                id="latencyChart"
                data={latencyChart}
                options={{ responsive: true, maintainAspectRatio: false }}
              />
              
            </div> */}

            {/* Errors Chart */}
            {/* <div style={{ height: "220px", width: "400px", marginBottom: 30 }}>
              <Line
                id="errorsChart"
                data={errorsChart}
                options={{ responsive: true, maintainAspectRatio: false }}
              />
            </div> */}
                {/* ✅ Horizontal Chart Layout */}
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: 30 }}>
      <div style={{ height: "220px", width: "400px" }}>
        <Line id="latencyChart" data={latencyChart} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
      <div style={{ height: "220px", width: "400px" }}>
        <Line id="errorsChart" data={errorsChart} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
        <div style={{ height: "220px", width: "400px" }}>
        <Line id="progressChar" data={progressChar} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
      
    </div>
    

            {/* ✅ Raw Data Table */}
            <h3>Raw Metrics Data</h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  background: "#fff",
                  borderRadius: 8,
                  tableLayout: "fixed",
                }}
              >
                <thead>
                  <tr style={{ background: "#fafafa" }}>
                    <th style={thStyle}>Service</th>
                    <th style={thStyle}>Latency (ms)</th>
                    <th style={thStyle}>Errors</th>
                    <th style={thStyle}>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {latency.map((l, idx) => (
                    <tr key={idx} style={{ borderTop: "1px solid #eee" }}>
                      <td style={tdStyle}>{l.service}</td>
                      <td style={{ ...tdStyle, color: l.latency > 500 ? "#dc3545" : "#28a745" }}>
                        {l.latency}
                      </td>
                      <td style={{ ...tdStyle, color: errors[idx]?.errors > 0 ? "#dc3545" : "#28a745" }}>
                        {errors[idx]?.errors ?? 0}
                      </td>
                      <td style={tdStyle}>{new Date(l.timestamp).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "8px 12px",
  fontSize: 13,
  color: "#666",
  borderBottom: "1px solid #ddd",
};

const tdStyle = {
  padding: "8px 12px",
  fontSize: 14,
  wordWrap: "break-word",
};
