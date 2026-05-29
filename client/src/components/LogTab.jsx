import { useState } from "react";

const MUSCLE_GROUPS = ["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Quads", "Hamstrings", "Glutes", "Calves", "Core"];

const s = {
  inp: { background: "#111", border: "1px solid #222", color: "#e8e2d0", padding: "10px 14px", fontFamily: "DM Mono", fontSize: 12, width: "100%", outline: "none", transition: "border 0.2s" },
  sel: { background: "#111", border: "1px solid #222", color: "#e8e2d0", padding: "10px 14px", fontFamily: "DM Mono", fontSize: 12, width: "100%", appearance: "none", cursor: "pointer", outline: "none" },
  label: { fontSize: 9, letterSpacing: "2px", color: "#555", textTransform: "uppercase", display: "block", marginBottom: 6 },
  badge: { display: "inline-block", background: "#1a1a1a", border: "1px solid #222", padding: "3px 8px", fontSize: 9, letterSpacing: 1, textTransform: "uppercase", color: "#c8f060" },
};

export default function LogTab({ workouts, loading, onAdd, onDelete }) {
  const [form, setForm] = useState({ exercise: "", muscleGroup: "Chest", sets: "", reps: "", weight: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleAdd = async () => {
    if (!form.exercise || !form.sets || !form.reps || !form.weight) {
      setError("Fill in all fields");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onAdd({
        exercise: form.exercise,
        muscleGroup: form.muscleGroup,
        sets: [{ setNumber: 1, reps: parseInt(form.reps), weight: parseFloat(form.weight) }],
        notes: "",
      });
      setForm({ exercise: "", muscleGroup: form.muscleGroup, sets: "", reps: "", weight: "" });
    } catch (err) {
      setError("Failed to save workout");
    } finally {
      setSaving(false);
    }
  };

  const totalVolume = workouts.reduce((acc, w) => {
    return acc + w.sets.reduce((a, s) => a + s.reps * s.weight, 0);
  }, 0);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "Bebas Neue", fontSize: 34, letterSpacing: 3, marginBottom: 4 }}>LOG WORKOUT</div>
        <div style={{ fontSize: 10, color: "#444", letterSpacing: 2 }}>{new Date().toDateString().toUpperCase()}</div>
      </div>

      {/* Form */}
      <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", padding: 20, marginBottom: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
          <div>
            <label style={s.label}>Exercise Name</label>
            <input style={s.inp} placeholder="e.g. Bench Press" value={form.exercise}
              onChange={e => setForm({ ...form, exercise: e.target.value })}
              onFocus={e => e.target.style.borderColor = "#c8f060"}
              onBlur={e => e.target.style.borderColor = "#222"} />
          </div>
          <div>
            <label style={s.label}>Muscle Group</label>
            <select style={s.sel} value={form.muscleGroup} onChange={e => setForm({ ...form, muscleGroup: e.target.value })}>
              {MUSCLE_GROUPS.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
          {[
            { key: "sets", label: "Sets", placeholder: "4" },
            { key: "reps", label: "Reps", placeholder: "8" },
            { key: "weight", label: "Weight (kg)", placeholder: "80" },
          ].map(f => (
            <div key={f.key}>
              <label style={s.label}>{f.label}</label>
              <input style={s.inp} type="number" placeholder={f.placeholder} value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                onFocus={e => e.target.style.borderColor = "#c8f060"}
                onBlur={e => e.target.style.borderColor = "#222"} />
            </div>
          ))}
        </div>
        {error && <p style={{ color: "#f87171", fontSize: 11, marginBottom: 12 }}>{error}</p>}
        <button
          onClick={handleAdd}
          disabled={saving}
          style={{ background: saving ? "#888" : "#c8f060", color: "#0a0a0a", border: "none", padding: "12px 28px", fontFamily: "DM Mono", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: saving ? "not-allowed" : "pointer", fontWeight: 500, transition: "all 0.15s" }}
        >
          {saving ? "Saving..." : "+ Add Exercise"}
        </button>
      </div>

      {/* Today's log */}
      {loading ? (
        <div style={{ textAlign: "center", color: "#333", padding: 32, fontSize: 11, letterSpacing: 2 }}>LOADING...</div>
      ) : workouts.length > 0 ? (
        <div>
          <div style={{ fontSize: 9, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>
            TODAY — {workouts.length} EXERCISE{workouts.length !== 1 ? "S" : ""}
          </div>
          <div style={{ border: "1px solid #1a1a1a" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 40px", gap: 10, padding: "8px 16px", background: "#0e0e0e", borderBottom: "1px solid #1a1a1a" }}>
              {["Exercise", "Group", "Reps", "Weight", ""].map((h, i) => (
                <div key={i} style={{ fontSize: 9, color: "#444", letterSpacing: 1, textTransform: "uppercase" }}>{h}</div>
              ))}
            </div>
            {workouts.map(w => (
              <div key={w._id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 40px", gap: 10, padding: "12px 16px", borderBottom: "1px solid #111", alignItems: "center" }}>
                <div style={{ fontSize: 13 }}>{w.exercise}</div>
                <div><span style={s.badge}>{w.muscleGroup}</span></div>
                <div style={{ color: "#c8f060", fontSize: 13 }}>{w.sets[0]?.reps}</div>
                <div style={{ fontSize: 13 }}>{w.sets[0]?.weight} <span style={{ color: "#444", fontSize: 10 }}>kg</span></div>
                <button onClick={() => onDelete(w._id)} style={{ background: "none", border: "none", color: "#333", cursor: "pointer", fontSize: 14, padding: 0 }} title="Delete">✕</button>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 14 }}>
            {[
              { label: "Total Volume", value: `${totalVolume.toLocaleString()} kg` },
              { label: "Total Sets", value: workouts.reduce((a, w) => a + w.sets.length, 0) },
              { label: "Exercises", value: workouts.length },
            ].map(stat => (
              <div key={stat.label} style={{ background: "#111", border: "1px solid #1e1e1e", padding: 16 }}>
                <div style={{ fontSize: 9, color: "#444", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{stat.label}</div>
                <div style={{ fontFamily: "Bebas Neue", fontSize: 26, letterSpacing: 2, color: "#c8f060" }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 0", color: "#1e1e1e" }}>
          <div style={{ fontFamily: "Bebas Neue", fontSize: 42, letterSpacing: 4, marginBottom: 8 }}>START LIFTING</div>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#333" }}>ADD YOUR FIRST EXERCISE ABOVE</div>
        </div>
      )}
    </div>
  );
}
