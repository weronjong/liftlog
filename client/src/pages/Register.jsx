import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
        <p className="text-[#444] text-xs tracking-widest uppercase mb-10">Create your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] tracking-widest text-[#555] uppercase block mb-2">Name</label>
            <input
              type="text"
              required
              className="w-full bg-[#111] border border-[#222] text-[#e8e2d0] px-4 py-3 text-sm focus:border-[#c8f060] focus:outline-none transition-colors"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </div>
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
              placeholder="Min 6 characters"
            />
          </div>

          {error && <p className="text-red-400 text-xs tracking-wide">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c8f060] text-[#0a0a0a] py-3 text-xs tracking-widest uppercase font-medium hover:bg-[#d9ff70] transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-[#444] text-xs mt-6 tracking-wide">
          Already have an account?{" "}
          <Link to="/login" className="text-[#c8f060] hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
