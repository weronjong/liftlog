import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div style={{ fontFamily: "Bebas Neue", fontSize: 48, letterSpacing: 6, color: "#c8f060", marginBottom: 4 }}>
          LIFTLOG
        </div>
        <p className="text-[#444] text-xs tracking-widest uppercase mb-10">Track. Progress. Dominate.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] tracking-widest text-[#555] uppercase block mb-2">Email</label>
            <input
              type="email"
              required
              className="w-full bg-[#111] border border-[#222] text-[#e8e2d0] px-4 py-3 text-sm focus:border-[#c8f060] focus:outline-none transition-colors"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="text-[10px] tracking-widest text-[#555] uppercase block mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full bg-[#111] border border-[#222] text-[#e8e2d0] px-4 py-3 text-sm focus:border-[#c8f060] focus:outline-none transition-colors"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-400 text-xs tracking-wide">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c8f060] text-[#0a0a0a] py-3 text-xs tracking-widest uppercase font-medium hover:bg-[#d9ff70] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="text-[#444] text-xs mt-6 tracking-wide">
          No account?{" "}
          <Link to="/register" className="text-[#c8f060] hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}
