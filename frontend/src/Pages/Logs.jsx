// src/pages/Logs.jsx
import { useEffect, useState } from "react";
import { apiFetch } from "../Api/client";
import Navbar from "../Components/Navbar";

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({
    env: "",
    service: "",
    level: "",
    from: "",
    to: "",
    text: ""
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams(filters).toString();
      const data = await apiFetch("logs", `/api/logs?${query}`);
      setLogs(data);
      setErr(null);
      setPage(1); // reset page on new search
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const paginatedLogs = logs.slice((page - 1) * pageSize, page * pageSize);

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case "error": return "#dc3545"; // red
      case "warn":
      case "warning": return "#ffc107"; // yellow
      case "info": return "#17a2b8"; // blue
      default: return "#343a40"; // dark grey
    }
  };

  // ✅ Export all logs (not just current page)
  const exportCSV = () => {
    const header = "timestamp,env,service,level,code,message\n";
    // const rows = logs.map(l =>
    //   `${l.timestamp},${l.env},${l.service},${l.level},${l.code},${l.message}`
    // ).join("\n"); --------all logs
    const rows = paginatedLogs.map(l => `${l.timestamp},${l.service},${l.level},${l.message}`).join("\n");
    //Coming in pagination
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "logs.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "logs.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h2>Logs</h2>

        {/* Filter Inputs */}
        <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input name="env" placeholder="Env" value={filters.env} onChange={handleChange} />
          <input name="service" placeholder="Service" value={filters.service} onChange={handleChange} />
          <input name="level" placeholder="Level" value={filters.level} onChange={handleChange} />
          <input name="from" type="date" value={filters.from} onChange={handleChange} />
          <input name="to" type="date" value={filters.to} onChange={handleChange} />
          <input name="text" placeholder="Search text" value={filters.text} onChange={handleChange} />
          <button onClick={fetchLogs}>Apply Filters</button>
        </div>

        {/* Export buttons */}
        <div style={{ marginBottom: 20 }}>
          <button onClick={exportCSV} style={{ marginRight: 10 }}>Export CSV</button>
          <button onClick={exportJSON}>Export JSON</button>
        </div>

        {err && <p style={{ color: "red" }}>{err}</p>}
        {loading ? (
          <p>Loading…</p>
        ) : (
          <>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8 }}>
                <thead>
                  <tr style={{ background: "#fafafa" }}>
                    <th style={thStyle}>Timestamp</th>
                    <th style={thStyle}>Env</th>
                    <th style={thStyle}>Service</th>
                    <th style={thStyle}>Level</th>
                    <th style={thStyle}>Code</th>
                    <th style={thStyle}>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedLogs.map((l, idx) => (
                    <tr key={idx} style={{ borderTop: "1px solid #eee" }}>
                      <td style={tdStyle}>{l.timestamp}</td>
                      <td style={tdStyle}>{l.env}</td>
                      <td style={tdStyle}>{l.service}</td>
                      <td style={{ ...tdStyle, color: getLevelColor(l.level) }}>{l.level}</td>
                      <td style={tdStyle}>{l.code}</td>
                      <td style={tdStyle}>{l.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
              <span>Page {page} of {Math.ceil(logs.length / pageSize)}</span>
              <button disabled={page * pageSize >= logs.length} onClick={() => setPage(page + 1)}>Next</button>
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
  color: "#666"
};

const tdStyle = {
  padding: "8px 12px",
  fontSize: 14
};
