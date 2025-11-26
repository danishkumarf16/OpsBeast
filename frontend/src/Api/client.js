// Direct backend service URLs (skip Gateway)
const SERVICES = {
  docker:"http://localhost:5005",
  auth: "http://localhost:5001",
  logs: "http://localhost:5002",
  metrics: "http://localhost:5003",
  health: "http://localhost:5004",
};

// Generic fetch helper
export async function apiFetch(service, path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const baseUrl = SERVICES[service];
  if (!baseUrl) {
    throw new Error(`Unknown service: ${service}`);
  }

  const res = await fetch(`${baseUrl}${path}`, { ...options, headers });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}
