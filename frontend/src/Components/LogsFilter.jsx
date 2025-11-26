import { useState, useEffect } from "react";

const levels = ["DEBUG", "INFO", "WARN", "ERROR"];
const envs = ["PROD", "UAT", "SIT"];

export default function LogsFilters({ onChange, services }) {
  const [query, setQuery] = useState({
    text: "",
    level: "",
    service: "",
    env: "",
    from: "",
    to: ""
  });

  useEffect(() => {
    onChange(query);
  }, [query, onChange]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-3 mb-4">
      <input
        className="border rounded p-2 md:col-span-2"
        placeholder="Search text..."
        value={query.text}
        onChange={(e) => setQuery((q) => ({ ...q, text: e.target.value }))}
      />
      <select
        className="border rounded p-2"
        value={query.level}
        onChange={(e) => setQuery((q) => ({ ...q, level: e.target.value }))}
      >
        <option value="">All levels</option>
        {levels.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>
      <select
        className="border rounded p-2"
        value={query.service}
        onChange={(e) => setQuery((q) => ({ ...q, service: e.target.value }))}
      >
        <option value="">All services</option>
        {services.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select
        className="border rounded p-2"
        value={query.env}
        onChange={(e) => setQuery((q) => ({ ...q, env: e.target.value }))}
      >
        <option value="">All envs</option>
        {envs.map((e) => (
          <option key={e} value={e}>{e}</option>
        ))}
      </select>
      <input
        type="datetime-local"
        className="border rounded p-2"
        value={query.from}
        onChange={(e) => setQuery((q) => ({ ...q, from: e.target.value }))}
      />
      <input
        type="datetime-local"
        className="border rounded p-2"
        value={query.to}
        onChange={(e) => setQuery((q) => ({ ...q, to: e.target.value }))}
      />
    </div>
  );
}
