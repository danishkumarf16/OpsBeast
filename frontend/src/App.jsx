import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Overview from "./Pages/Overview";
import Logs from "./Pages/Logs";
import Graphs from "./Pages/Graphs";
import Health from "./Pages/Health";
import Docker from "./Pages/Docker";
import NotFound from "./Pages/NotFound";
import Login from "./Pages/Login";   // ✅ Added

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/overview" element={<Overview />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="/graphs" element={<Graphs />} />
        <Route path="/health" element={<Health />} />
        <Route path="/docker" element={<Docker />} />
        <Route path="/login" element={<Login />} />   {/* ✅ Added */}
        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
