import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/hire/student-apply";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setStatus(null);

    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email." });
    if (!password) return setStatus({ ok: false, text: "Password is required." });

    setSubmitting(true);
    setTimeout(() => {
      const res = login({ email: email.trim(), password });
      if (!res.ok) {
        setStatus({ ok: false, text: res.error || "Login failed." });
        setSubmitting(false);
        return;
      }
      navigate(from, { replace: true });
    }, 350);
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-6">
        <div className="text-3xl font-extrabold text-slate-900 logo-script">Techblooms</div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Log in</h1>
        <p className="mt-2 text-slate-600 text-sm">Access Student Apply after login.</p>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
              placeholder="Your password"
            />
          </div>

          {status && (
            <div
              className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                status.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
              }`}
            >
              {status.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-2xl bg-slate-900 text-white px-4 py-3 font-extrabold hover:shadow-glow transition-shadow disabled:opacity-60"
          >
            {submitting ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="mt-5 text-sm text-slate-600">
          New here?{" "}
          <Link to="/signup" className="font-bold text-accent-pink hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}

