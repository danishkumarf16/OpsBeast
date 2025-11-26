import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-6">AI DevOps Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/">Overview</Link>
          <Link to="/logs">Logs</Link>
          <Link to="/graphs">Graphs</Link>
          <Link to="/health">Health</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-100">{children}</main>
    </div>
  );
}
