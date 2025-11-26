function formatTs(ts) {
  try { return new Date(ts).toLocaleString(); } catch { return ts; }
}

export default function LogsTable({ items }) {
  return (
    <div className="border rounded bg-white">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Time</th>
            <th className="p-2">Env</th>
            <th className="p-2">Service</th>
            <th className="p-2">Level</th>
            <th className="p-2">Code</th>
            <th className="p-2">Message</th>
          </tr>
        </thead>
        <tbody>
          {items.map((row, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-2">{formatTs(row.timestamp)}</td>
              <td className="p-2">{row.env}</td>
              <td className="p-2">{row.service}</td>
              <td className="p-2">
                <span className={`px-2 py-1 rounded text-xs ${
                  row.level === "ERROR"
                    ? "bg-red-100 text-red-700"
                    : row.level === "WARN"
                    ? "bg-yellow-100 text-yellow-700"
                    : row.level === "INFO"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100 text-gray-700"
                }`}>{row.level}</span>
              </td>
              <td className="p-2">{row.code ?? "-"}</td>
              <td className="p-2">{row.message}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={6} className="p-4 text-center text-gray-500">
                No logs for selected filters
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
