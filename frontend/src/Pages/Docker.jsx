// src/pages/Docker.jsx
import { useState } from "react";
import { apiFetch } from "../Api/client";
import Navbar from "../Components/Navbar";

export default function Docker() {
  const [filters, setFilters] = useState({ image: "", container: "", port: "" });
  const [result, setResult] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

 const handleSearch = async () => {
  try {
    setLoading(true);
    const query = new URLSearchParams(filters).toString();

    // ✅ Direct backend call
    const data = await apiFetch("docker", `/api/docker?${query}`);

    setResult(data.result || []);
    setError(null);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h2>Docker Dashboard</h2>

        <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            name="image"
            placeholder="Image name"
            value={filters.image}
            onChange={handleChange}
          />
          <input
            name="container"
            placeholder="Container name"
            value={filters.container}
            onChange={handleChange}
          />
          <input
            name="port"
            placeholder="Port"
            value={filters.port}
            onChange={handleChange}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {loading ? (
          <p>Searching…</p>
        ) : (
          <div style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
            <h3>Result</h3>
            <pre style={{ background: "#f8f9fa", padding: 12, borderRadius: 8 }}>
              {result.length ? result.join("\n") : "No results"}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
