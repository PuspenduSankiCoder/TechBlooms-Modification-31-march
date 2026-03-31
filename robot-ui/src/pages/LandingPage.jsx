import React, { useMemo, useRef, useState } from "react";

const tabs = ["Projects", "Research", "Services"];

function DashboardPreview() {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-soft border border-slate-100 bg-gradient-to-br from-white to-slate-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,76,137,0.18),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.16),transparent_45%)]" />
      <video
        className="w-full h-full object-cover"
        src="/Turbine.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/80 backdrop-blur border border-slate-100 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">Techblooms Dashboard</div>
            <div className="text-xs text-slate-600">Auto preview (loop)</div>
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue text-white shadow-glow">
            Live
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-r from-accent-pink/20 via-purple-500/20 to-accent-blue/20 blur-2xl" />
    </div>
  );
}

function MarqueeFeatured() {
  const cards = [
    {
      title: "Smart Health Monitor",
      desc: "IoT devices for real-time patient insights.",
    },
    { title: "AI Crop Disease Detection", desc: "Drone + analytics for farm health." },
    { title: "Autonomous Quadcopter", desc: "GPS navigation for disaster zones." },
    { title: "Blockchain Secure Voting", desc: "Transparent voting with secure consensus." },
    { title: "IoT Smart Helmet", desc: "Accident + alcohol detection for safety." },
  ];

  const doubled = [...cards, ...cards];
  const videoRefs = React.useRef({});

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <div className="text-sm font-semibold text-slate-900">Featured projects</div>
          <div className="text-xs text-slate-600">A moving carousel (right → left)</div>
        </div>
        <div className="text-xs text-slate-500 font-semibold bg-slate-50 border border-slate-100 px-3 py-1 rounded-full">
          Hover cards to pause
        </div>
      </div>

      <div className="tb-marquee group">
        <div className="tb-marquee-track">
          {doubled.map((p, idx) => (
            <div
              key={`${p.title}-${idx}`}
              className="tb-marquee-item"
              aria-label={p.title}
                onMouseEnter={() => {
                  const v = videoRefs.current[`${p.title}-${idx}`];
                  v?.play?.().catch(() => {});
                }}
                onMouseLeave={() => {
                  const v = videoRefs.current[`${p.title}-${idx}`];
                  if (v) v.pause();
                }}
            >
              <div className="h-full p-4 flex flex-col gap-3">
                <div className="rounded-2xl overflow-hidden border border-slate-100 bg-gradient-to-br from-slate-50 to-white relative">
                  <video
                    className="w-full h-32 object-cover"
                    src="/Turbine.mp4"
                    muted
                    playsInline
                    loop
                    preload="metadata"
                      ref={(el) => {
                        videoRefs.current[`${p.title}-${idx}`] = el;
                      }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(234,76,137,0.25),transparent_55%)]" />
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900">{p.title}</div>
                  <div className="text-sm text-slate-600 leading-relaxed">{p.desc}</div>
                </div>
                <div className="mt-auto">
                  <button className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-accent-pink hover:text-accent-pink transition-colors bg-white/70">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState("Projects");
  const [query, setQuery] = useState("");
  const formRef = useRef(null);

  const domains = useMemo(
    () => [
      { title: "AI in Healthcare", icon: "🩺", detail: "Diagnostics, telemedicine, smart monitoring." },
      { title: "IoT in Agriculture", icon: "🌾", detail: "Drone insights, crop health, precision farming." },
      { title: "Drone Technology", icon: "🛩️", detail: "Autonomous navigation and disaster response." },
      { title: "Cybersecurity", icon: "🛡️", detail: "Threat modeling, secure systems, resilient infra." },
      { title: "Web Development", icon: "💻", detail: "Modern frontends and full-stack delivery." },
    ],
    []
  );

  const onSearch = () => {
    if (activeTab === "Projects") {
      document.getElementById("featured-projects")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (activeTab === "Research") {
      document.getElementById("expertise")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    document.getElementById("why-choose")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Section 1: Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white/80 backdrop-blur px-4 py-2 shadow-soft">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue" />
              <span className="text-xs font-semibold text-slate-700">
                Startup-style research + real-world projects
              </span>
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              Innovate · Learn · Build
            </h1>
            <p className="mt-4 text-slate-600 text-base leading-relaxed max-w-xl">
              Join hands-on projects, explore cutting-edge research, and collaborate with industry mentors. 
              Built for learners who want impact—not just ideas.
            </p>

            <div ref={formRef} className="mt-6 rounded-3xl border border-slate-100 bg-white/80 backdrop-blur shadow-soft p-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <div className="flex-1 relative">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-28 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
                    placeholder={`Search ${activeTab.toLowerCase()}...`}
                  />
                  <div className="absolute inset-y-0 right-2 flex items-center">
                    <div className="hidden sm:flex gap-1">
                      {tabs.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setActiveTab(t)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                            activeTab === t
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-white/70 text-slate-700 border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onSearch}
                  className="rounded-2xl bg-slate-900 text-white font-bold px-5 py-3 hover:shadow-glow transition-shadow"
                >
                  Search
                </button>
              </div>
              <div className="mt-3 sm:hidden flex gap-2 overflow-x-auto pb-1">
                {tabs.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTab(t)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      activeTab === t
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white/70 text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { label: "Browse Projects", onClick: () => (window.location.href = "/projects") },
                { label: "View Research Papers", onClick: () => (window.location.href = "/research-papers") },
                { label: "Hire Talent", onClick: () => (window.location.href = "/hire/student-apply") },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={b.onClick}
                  className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-accent-pink hover:text-accent-pink transition-colors"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute -inset-4 bg-[radial-gradient(circle_at_30%_20%,rgba(234,76,137,0.25),transparent_55%),radial-gradient(circle_at_70%_40%,rgba(59,130,246,0.18),transparent_55%)] blur-2xl" />
            <div className="animate-tb-float relative">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Domain of Expertise */}
      <section id="expertise" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Domain of expertise</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Explore the areas where Techblooms focuses on building real products and publishing useful research.
            </p>
          </div>
          <div className="text-sm text-slate-500 font-semibold">
            Swipe on mobile • Hover on desktop
          </div>
        </div>

        <div className="mt-7 flex gap-4 overflow-x-auto pb-3">
          {domains.map((d) => (
            <div
              key={d.title}
              className="min-w-[280px] max-w-[320px] flex-1 rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-pink/25 via-purple-500/20 to-accent-blue/20 border border-slate-100 flex items-center justify-center text-2xl">
                  {d.icon}
                </div>
                <div className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                  {d.title.split(" ")[0]}
                </div>
              </div>
              <div className="mt-4 text-lg font-extrabold text-slate-900">{d.title}</div>
              <div className="mt-2 text-sm text-slate-600 leading-relaxed">{d.detail}</div>
              <button
                type="button"
                className="mt-4 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-accent-pink hover:text-accent-pink transition-colors bg-white/60"
                onClick={() => (window.location.href = "/projects")}
              >
                Explore Projects
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Featured Projects */}
      <section id="featured-projects" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <MarqueeFeatured />
      </section>

      {/* Section 4: Why Choose Techblooms */}
      <section id="why-choose" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Why choose Techblooms
        </h2>
        <p className="mt-2 text-slate-600 max-w-2xl">
          A platform designed for momentum: build, test, publish, and ship with mentors who care.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "Real-world projects", d: "Ship work that mirrors industry constraints and timelines.", i: "🧩" },
            { t: "Research opportunities", d: "Collaborate on publishable research with clear milestones.", i: "📚" },
            { t: "Industry mentorship", d: "Hands-on guidance from practitioners and faculty.", i: "🤝" },
            { t: "Skill-based learning", d: "Learn by building: frontends, backends, and systems.", i: "⚡" },
          ].map((c) => (
            <div
              key={c.t}
              className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900/5 to-accent-pink/20 border border-slate-100 flex items-center justify-center text-2xl">
                {c.i}
              </div>
              <div className="mt-4 text-lg font-extrabold text-slate-900">{c.t}</div>
              <div className="mt-2 text-sm text-slate-600 leading-relaxed">{c.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Contact</h2>
            <p className="mt-2 text-slate-600 max-w-xl">
              Tell us what you want to build. We will respond with the right mentor and next steps.
            </p>

            <ContactForm />
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <div className="text-sm font-semibold text-slate-900">Illustration</div>
              <div className="text-xs text-slate-500">Minimal, modern, inspired</div>
            </div>
            <div className="p-6">
              <div className="relative h-72 rounded-3xl overflow-hidden bg-gradient-to-br from-accent-pink/20 via-purple-500/15 to-accent-blue/15 border border-slate-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(234,76,137,0.35),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(59,130,246,0.28),transparent_45%)]" />
                <div className="absolute left-5 top-5 rounded-2xl bg-white/80 backdrop-blur border border-slate-100 px-4 py-3 shadow-soft">
                  <div className="text-xs font-bold text-slate-500">MENTORSHIP</div>
                  <div className="text-lg font-extrabold text-slate-900 mt-1">Fast feedback</div>
                </div>
                <div className="absolute right-5 bottom-5 rounded-2xl bg-white/80 backdrop-blur border border-slate-100 px-4 py-3 shadow-soft">
                  <div className="text-xs font-bold text-slate-500">RESEARCH</div>
                  <div className="text-lg font-extrabold text-slate-900 mt-1">Publish-ready</div>
                </div>
                <div className="absolute inset-x-0 bottom-8 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue animate-pulse shadow-glow" />
                </div>
              </div>
              <div className="mt-5 text-sm text-slate-600 leading-relaxed">
                We help you map ideas into prototypes, test them, and share the results.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!name.trim()) return setStatus({ ok: false, text: "Name is required." });
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email." });
    if (message.trim().length < 8) return setStatus({ ok: false, text: "Message should be at least 8 characters." });

    try {
      setSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to send message.");
      }
      setStatus({ ok: true, text: "Thanks! Your message has been received." });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({ ok: false, text: err.message || "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-6 rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5">
      <div className="grid gap-4">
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
          <label className="text-sm font-semibold text-slate-700">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-accent-pink/15"
            placeholder="Tell us about your idea..."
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
          className="rounded-2xl bg-slate-900 text-white px-5 py-3 font-extrabold hover:shadow-glow transition-shadow disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}

