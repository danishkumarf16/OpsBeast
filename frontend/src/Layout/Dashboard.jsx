// src/layouts/DashboardLayout.jsx
import { NavLink } from "react-router-dom";

export default function DashboardLayout({ title, actions, children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b">
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-blue-600" />
            <span className="text-xl font-bold text-gray-900">AI DevOps Dashboard</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <NavLink to="/" end className={({ isActive }) =>
              `pb-2 border-b-2 ${isActive ? "border-blue-600 text-blue-700 font-semibold" : "border-transparent text-gray-600 hover:text-gray-900"}`
            }>Overview</NavLink>
            <NavLink to="/logs" className={({ isActive }) =>
              `pb-2 border-b-2 ${isActive ? "border-blue-600 text-blue-700 font-semibold" : "border-transparent text-gray-600 hover:text-gray-900"}`
            }>Logs</NavLink>
            <NavLink to="/graphs" className={({ isActive }) =>
              `pb-2 border-b-2 ${isActive ? "border-blue-600 text-blue-700 font-semibold" : "border-transparent text-gray-600 hover:text-gray-900"}`
            }>Graphs</NavLink>
                 <NavLink to="/docker" className={({ isActive }) =>
              `pb-2 border-b-2 ${isActive ? "border-blue-600 text-blue-700 font-semibold" : "border-transparent text-gray-600 hover:text-gray-900"}`
            }>Docker</NavLink>
            <NavLink to="/health" className={({ isActive }) =>
              `pb-2 border-b-2 ${isActive ? "border-blue-600 text-blue-700 font-semibold" : "border-transparent text-gray-600 hover:text-gray-900"}`
            }>Health</NavLink>
          </nav>
        </div>
      </header>

      {/* Page header */}
      <div className="max-w-screen-xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <div className="flex items-center gap-3">{actions}</div>
      </div>

      {/* Content card */}
      <main className="max-w-screen-xl mx-auto px-6 pb-10">
        <div className="bg-white rounded-2xl shadow-xl p-6">{children}</div>
      </main>
    </div>
  );
}
