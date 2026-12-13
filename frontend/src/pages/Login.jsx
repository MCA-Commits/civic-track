import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { authenticate } = useAuth();
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const user = await authenticate("login", form);
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login");
    }
  }
  return (
    <div className="auth-wrap">
      <form className="panel auth-panel" onSubmit={submit}>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Login to CivicTrack</h1>
        <p className="muted">Track local issues and stay informed.</p>
        {error && <p className="error">{error}</p>}
        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        <button className="btn full">Login</button>
        <p className="muted center">
          New to CivicTrack? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
