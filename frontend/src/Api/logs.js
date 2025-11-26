export async function fetchLogs() {
  const res = await fetch("/mock/logs.json");
  if (!res.ok) throw new Error("Failed to load logs");
  const data = await res.json();
  // Normalize timestamp to Date object for sorting
  return data.map((d) => ({ ...d, ts: new Date(d.timestamp) }));
}
