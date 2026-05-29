import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import LogTab from "../components/LogTab";
import ProgressTab from "../components/ProgressTab";
import TipsTab from "../components/TipsTab";
import AskJeron from "../components/AskJeron";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [workouts, setWorkouts] = useState([]);
  const [loadingWorkouts, setLoadingWorkouts] = useState(true);

  const tab = location.pathname === "/progress" ? "progress"
    : location.pathname === "/tips" ? "tips"
    : "log";

  useEffect(() => {
    fetchTodaysWorkouts();
  }, []);

  const fetchTodaysWorkouts = async () => {
    try {
      const res = await axios.get("/api/workouts/today");
      setWorkouts(res.data);
    } catch (err) {
      console.error("Failed to fetch workouts", err);
    } finally {
      setLoadingWorkouts(false);
    }
  };

  const addWorkout = async (data) => {
    const res = await axios.post("/api/workouts", data);
    setWorkouts(prev => [res.data, ...prev]);
    return res.data;
  };

  const deleteWorkout = async (id) => {
    await axios.delete(`/api/workouts/${id}`);
    setWorkouts(prev => prev.filter(w => w._id !== id));
  };

  return (
    <div style={{ fontFamily: "DM Mono, monospace", background: "#0a0a0a", minHeight: "100vh", color: "#e8e2d0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a1a", padding: "0 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 18 }}>
          <span style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: 26, letterSpacing: 4, color: "#c8f060" }}>LIFTLOG</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 10, color: "#444", letterSpacing: 1 }}>HI, {user?.name?.toUpperCase()}</span>
            <button
              onClick={logout}
              style={{ background: "none", border: "1px solid #222", color: "#555", padding: "6px 12px", fontSize: 9, letterSpacing: 1, cursor: "pointer", fontFamily: "DM Mono" }}
            >
              LOGOUT
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", gap: 4, marginTop: 8 }}>
          {[
            { id: "log", label: "📝 Log", path: "/" },
            { id: "progress", label: "📊 Progress", path: "/progress" },
            { id: "tips", label: "💡 Tips", path: "/tips" },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => navigate(t.path)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "10px 18px", fontFamily: "DM Mono", fontSize: 11,
                letterSpacing: 2, textTransform: "uppercase",
                color: tab === t.id ? "#c8f060" : "#555",
                borderBottom: tab === t.id ? "2px solid #c8f060" : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "28px 24px" }}>
        <Routes>
          <Route path="/" element={<LogTab workouts={workouts} loading={loadingWorkouts} onAdd={addWorkout} onDelete={deleteWorkout} />} />
          <Route path="/progress" element={<ProgressTab />} />
          <Route path="/tips" element={<TipsTab />} />
        </Routes>
      </div>
      <AskJeron />
    </div>
  );
}
