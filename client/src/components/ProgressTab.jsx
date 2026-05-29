import { useState, useEffect } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const EXERCISES = ["Bench Press", "Squat", "Deadlift", "Overhead Press", "Pull Up"];

export default function ProgressTab() {
  const [selectedExercise, setSelectedExercise] = useState("Bench Press");
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchExerciseHistory(selectedExercise);
  }, [selectedExercise]);

  const fetchExerciseHistory = async (exercise) => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/workouts/exercise/${encodeURIComponent(exercise)}`);
      const data = res.data.map(w => ({
        date: new Date(w.date).toLocaleDateString("en-SG", { month: "short", day: "numeric" }),
        weight: w.sets[0]?.weight || 0,
        reps: w.sets[0]?.reps || 0,
      }));
      setChartData(data);
    } catch (err) {
      console.error("Failed to fetch exercise history", err);
    } finally {
      setLoading(false);
    }
  };

  const maxWeight = chartData.length ? Math.max(...chartData.map(d => d.weight)) : 0;
  const firstWeight = chartData[0]?.weight || 0;
  const gain = maxWeight - firstWeight;

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "Bebas Neue", fontSize: 34, letterSpacing: 3, marginBottom: 4 }}>PROGRESS</div>
        <div style={{ fontSize: 10, color: "#444", letterSpacing: 2 }}>WEIGHT OVER TIME PER EXERCISE</div>
      </div>

      {/* Exercise selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {EXERCISES.map(ex => (
          <button
            key={ex}
            onClick={() => setSelectedExercise(ex)}
            style={{
              background: selectedExercise === ex ? "#c8f060" : "#111",
              color: selectedExercise === ex ? "#0a0a0a" : "#555",
              border: `1px solid ${selectedExercise === ex ? "#c8f060" : "#222"}`,
              padding: "8px 14px", fontSize: 10, letterSpacing: 1, textTransform: "uppercase",
              fontFamily: "DM Mono", cursor: "pointer", transition: "all 0.2s",
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", padding: 20, marginBottom: 16 }}>
        {loading ? (
          <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "#333", fontSize: 11, letterSpacing: 2 }}>LOADING...</div>
        ) : chartData.length === 0 ? (
          <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "#2a2a2a", fontSize: 11, letterSpacing: 2, textAlign: "center" }}>
            NO DATA YET — LOG SOME {selectedExercise.toUpperCase()} SETS
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="date" stroke="#333" tick={{ fontFamily: "DM Mono", fontSize: 10, fill: "#444" }} />
              <YAxis stroke="#333" tick={{ fontFamily: "DM Mono", fontSize: 10, fill: "#444" }} unit="kg" />
              <Tooltip contentStyle={{ background: "#111", border: "1px solid #222", fontFamily: "DM Mono", fontSize: 11, color: "#e8e2d0" }} itemStyle={{ color: "#c8f060" }} />
              <Line type="monotone" dataKey="weight" stroke="#c8f060" strokeWidth={2} dot={{ fill: "#c8f060", r: 4 }} activeDot={{ r: 6, fill: "#d9ff70" }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Stats */}
      {chartData.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {[
            { label: "Starting Weight", value: `${firstWeight} kg` },
            { label: "Current PR", value: `${maxWeight} kg` },
            { label: "Total Gain", value: `${gain >= 0 ? "+" : ""}${gain} kg` },
          ].map(stat => (
            <div key={stat.label} style={{ background: "#111", border: "1px solid #1e1e1e", padding: 16 }}>
              <div style={{ fontSize: 9, color: "#444", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{stat.label}</div>
              <div style={{ fontFamily: "Bebas Neue", fontSize: 26, letterSpacing: 2, color: "#c8f060" }}>{stat.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
