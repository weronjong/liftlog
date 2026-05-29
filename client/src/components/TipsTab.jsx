import { useState } from "react";

const TIPS = [
  { category: "Hypertrophy", author: "Mike Israetel", tip: "Train each muscle group 2x per week with 10–20 working sets total. More frequency = more growth signals.", icon: "💪" },
  { category: "Progressive Overload", author: "Jeff Nippard", tip: "Add weight only when you can complete all reps with good form. Small jumps (2.5kg) compound massively over months.", icon: "📈" },
  { category: "Recovery", author: "Mike Israetel", tip: "Sleep is the #1 recovery tool. 7–9 hours of quality sleep boosts muscle protein synthesis more than most supplements.", icon: "😴" },
  { category: "Technique", author: "Jeff Nippard", tip: "Control the eccentric (lowering) phase. A 2–3 second negative increases time under tension and muscle damage — key for growth.", icon: "🎯" },
  { category: "Nutrition", author: "Mike Israetel", tip: "Eat 0.7–1g of protein per pound of bodyweight. Spread it across 3–5 meals to maximise muscle protein synthesis.", icon: "🥩" },
  { category: "Volume Landmarks", author: "Mike Israetel", tip: "Start at your Minimum Effective Volume (MEV), progress to Maximum Adaptive Volume (MAV), then deload before hitting Maximum Recoverable Volume (MRV).", icon: "📊" },
  { category: "Deloading", author: "Jeff Nippard", tip: "Deload every 4–8 weeks by reducing volume by 40–50%. This allows connective tissue to recover and supercompensation to occur.", icon: "🔄" },
  { category: "Mind-Muscle", author: "Jeff Nippard", tip: "Focus on feeling the target muscle contract, not just moving the weight. Studies show this increases EMG activation by up to 30%.", icon: "🧠" },
];

export default function TipsTab() {
  const [tipIndex, setTipIndex] = useState(0);
  const tip = TIPS[tipIndex];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "Bebas Neue", fontSize: 34, letterSpacing: 3, marginBottom: 4 }}>TRAINING TIPS</div>
        <div style={{ fontSize: 10, color: "#444", letterSpacing: 2 }}>EVIDENCE-BASED · SCIENCE-BACKED</div>
      </div>

      {/* Featured tip */}
      <div style={{ background: "#0e0e0e", border: "1px solid #c8f06033", padding: 28, marginBottom: 20, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -10, right: 10, fontFamily: "Bebas Neue", fontSize: 100, color: "#c8f06008", lineHeight: 1 }}>{tip.icon}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span style={{ fontFamily: "Bebas Neue", fontSize: 13, letterSpacing: 3, color: "#c8f060" }}>{tip.category.toUpperCase()}</span>
          <span style={{ color: "#333" }}>·</span>
          <span style={{ fontSize: 10, color: "#555", letterSpacing: 1 }}>{tip.author}</span>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: "#ccc", maxWidth: 560, position: "relative" }}>{tip.tip}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 20 }}>
          <button
            onClick={() => setTipIndex((tipIndex - 1 + TIPS.length) % TIPS.length)}
            style={{ background: "none", border: "1px solid #222", color: "#555", padding: "8px 16px", fontFamily: "DM Mono", fontSize: 10, letterSpacing: 1, cursor: "pointer", transition: "all 0.2s" }}
          >← PREV</button>
          <button
            onClick={() => setTipIndex((tipIndex + 1) % TIPS.length)}
            style={{ background: "none", border: "1px solid #222", color: "#555", padding: "8px 16px", fontFamily: "DM Mono", fontSize: 10, letterSpacing: 1, cursor: "pointer", transition: "all 0.2s" }}
          >NEXT →</button>
          <span style={{ fontSize: 10, color: "#333", marginLeft: 8 }}>{tipIndex + 1} / {TIPS.length}</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ fontSize: 9, color: "#444", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>ALL TIPS</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {TIPS.map((t, i) => (
          <div
            key={i}
            onClick={() => setTipIndex(i)}
            style={{
              background: i === tipIndex ? "#111" : "#0a0a0a",
              border: `1px solid ${i === tipIndex ? "#c8f06055" : "#1a1a1a"}`,
              padding: 14, cursor: "pointer", transition: "all 0.2s",
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 6 }}>{t.icon}</div>
            <div style={{ fontFamily: "Bebas Neue", fontSize: 12, letterSpacing: 2, color: i === tipIndex ? "#c8f060" : "#e8e2d0", marginBottom: 2 }}>{t.category}</div>
            <div style={{ fontSize: 9, color: "#444", letterSpacing: 1 }}>{t.author}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
