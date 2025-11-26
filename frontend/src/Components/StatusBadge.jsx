// src/components/StatusBadge.jsx
export default function StatusBadge({ status }) {
  const map = {
    Healthy: "bg-green-100 text-green-700",
    Warning: "bg-yellow-100 text-yellow-700",
    Down: "bg-red-100 text-red-700",
    Info: "bg-blue-100 text-blue-700",
    Error: "bg-red-100 text-red-700",
    Warn: "bg-yellow-100 text-yellow-700",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${map[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}
