import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function SignupPage() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim()) return setStatus({ ok: false, text: "Name is required." });
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email." });
    if (password.length < 8) return setStatus({ ok: false, text: "Password must be at least 8 characters." });
    if (password !== confirm) return setStatus({ ok: false, text: "Passwords do not match." });

    setSubmitting(true);
    setTimeout(() => {
      const res = signup({ name: name.trim(), email: email.trim(), password });
      if (!res.ok) {
        setStatus({ ok: false, text: res.error || "Signup failed." });
        setSubmitting(false);
        return;
      }
      navigate("/hire/student-apply");
    }, 350);
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-6">
        <div className="text-3xl font-extrabold text-slate-900 logo-script">Techblooms</div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Create your account</h1>
        <p className="mt-2 text-slate-600 text-sm">Join to access Student Apply.</p>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
              placeholder="Your name"
            />
          </div>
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
              placeholder="Minimum 8 characters"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Confirm password</label>
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
              placeholder="Re-enter password"
            />
          </div>

          {status && (
            <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${status.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {status.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-2xl bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue text-white px-4 py-3 font-extrabold hover:shadow-glow transition-shadow disabled:opacity-60"
          >
            {submitting ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-5 text-sm text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-accent-pink hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

