import React, { useMemo, useState } from "react";

function WorkshopCard({ t, d, when, badge }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
          {badge}
        </div>
        <div className="text-xs font-semibold text-slate-500">{when}</div>
      </div>
      <div className="mt-3 text-lg font-extrabold text-slate-900">{t}</div>
      <div className="mt-2 text-sm text-slate-600 leading-relaxed">{d}</div>
      <button className="mt-5 w-full rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow">
        View agenda
      </button>
    </div>
  );
}

export default function WorkshopPage() {
  const upcoming = useMemo(
    () => [
      { t: "Research Methodology Sprint", d: "From problem statement to testable hypotheses.", when: "Apr 12 • 3 weeks", badge: "Upcoming" },
      { t: "IoT Systems & Prototyping", d: "Sensors, telemetry, and dashboard integration.", when: "May 03 • 2 weeks", badge: "Upcoming" },
      { t: "Secure-by-Design Web Workshop", d: "Practical security patterns for modern frontends.", when: "Jun 01 • 1 week", badge: "Upcoming" },
    ],
    []
  );

  const past = useMemo(
    () => [
      { t: "Drone Navigation Essentials", d: "Navigation basics and sensor fusion fundamentals.", when: "Feb 2026", badge: "Past" },
      { t: "Blockchain for Builders", d: "Verifiable flows and implementation patterns.", when: "Jan 2026", badge: "Past" },
      { t: "Edge AI Starter Lab", d: "Lightweight inference pipelines and deployment notes.", when: "Dec 2025", badge: "Past" },
    ],
    []
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState(upcoming[0]?.t || "");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const enroll = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!name.trim()) return setStatus({ ok: false, text: "Name is required." });
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email." });
    if (!selected) return setStatus({ ok: false, text: "Pick a workshop." });

    try {
      setSubmitting(true);
      const res = await fetch("/api/workshops/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), workshop: selected }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to enroll.");
      }
      setStatus({ ok: true, text: "Enrollment confirmed. Watch your inbox for updates." });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({ ok: false, text: err.message || "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Workshops</h1>
      <p className="mt-2 text-slate-600 max-w-2xl">
        Upcoming sessions, past recordings, and an enroll form.
      </p>

      {/* Section 1: Upcoming Workshops */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">Upcoming workshops</h2>
        <div className="mt-7 grid md:grid-cols-3 gap-4">
          {upcoming.map((w) => (
            <WorkshopCard key={w.t} t={w.t} d={w.d} when={w.when} badge={w.badge} />
          ))}
        </div>
      </section>

      {/* Section 2: Past Workshops */}
      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-slate-900">Past workshops</h2>
        <div className="mt-7 grid md:grid-cols-3 gap-4">
          {past.map((w) => (
            <WorkshopCard key={w.t} t={w.t} d={w.d} when={w.when} badge={w.badge} />
          ))}
        </div>
      </section>

      {/* Section 3: Enroll */}
      <section className="mt-14">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Enroll</h2>
            <p className="mt-2 text-slate-600">
              Pick an upcoming workshop and we will email you the details.
            </p>
            <div className="mt-5 rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5">
              <form onSubmit={enroll} className="grid gap-4">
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
                  <label className="text-sm font-semibold text-slate-700">Workshop</label>
                  <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
                  >
                    {upcoming.map((w) => (
                      <option key={w.t} value={w.t}>
                        {w.t}
                      </option>
                    ))}
                  </select>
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
                  className="rounded-2xl bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue text-white px-4 py-3 text-sm font-extrabold hover:shadow-glow transition-shadow disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Confirm enrollment"}
                </button>
              </form>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-6 overflow-hidden">
            <div className="text-sm font-semibold text-slate-900">What you get</div>
            <div className="mt-3 grid gap-3">
              {[
                { t: "Hands-on exercises", d: "Build artifacts you can show in a portfolio." },
                { t: "Mentor feedback", d: "Review loops designed for real progress." },
                { t: "Project templates", d: "Reusable patterns for fast implementation." },
                { t: "Career-ready outputs", d: "Clear deliverables and next steps." },
              ].map((x) => (
                <div
                  key={x.t}
                  className="rounded-2xl border border-slate-100 bg-white/70 p-4"
                >
                  <div className="font-extrabold text-slate-900">{x.t}</div>
                  <div className="mt-1 text-sm text-slate-600 leading-relaxed">{x.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 h-40 rounded-3xl border border-slate-100 bg-gradient-to-br from-accent-pink/20 via-purple-500/15 to-accent-blue/15 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(234,76,137,0.35),transparent_45%)]" />
              <div className="absolute left-5 bottom-5 rounded-2xl bg-white/80 backdrop-blur border border-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
                Smooth • Modern • Interactive
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

