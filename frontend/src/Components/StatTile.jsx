// src/components/StatTile.jsx
export default function StatTile({ label, value, tone = "default" }) {
  const toneMap = {
    default: "text-gray-900",
    red: "text-red-600",
    blue: "text-blue-600",
    green: "text-green-600",
  };
  return (
    <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
      <div className="text-sm text-gray-500">{label}</div>
      <div className={`mt-1 text-3xl font-bold ${toneMap[tone]}`}>{value}</div>
    </div>
  );
}
