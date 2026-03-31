import React, { useEffect, useMemo, useState } from "react";

const carouselGradients = [
  "from-accent-pink/25 via-purple-500/15 to-accent-blue/20",
  "from-accent-blue/25 via-purple-500/15 to-accent-pink/20",
  "from-purple-500/25 via-accent-pink/15 to-accent-blue/15",
  "from-slate-900/10 via-accent-pink/20 to-accent-blue/20",
];

export default function ResearchPapersPage() {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setImgIndex((i) => (i + 1) % carouselGradients.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, []);

  const publications = useMemo(
    () => [
      {
        title: "IoT-based Smart Agriculture Drone System",
        abstract:
          "A practical architecture for drone-assisted crop monitoring using IoT telemetry and analytics pipelines.",
        author: "Dr. Himadri Nath Saha",
      },
      {
        title: "Ultrasonic Smart Glasses for Visually Impaired Navigation",
        abstract:
          "Low-cost obstacle detection and feedback loops designed for real-world accessibility.",
        author: "Techblooms Research Lab",
      },
      {
        title: "Blockchain Secure Voting System",
        abstract:
          "An auditable voting flow focused on transparency, verification, and trust minimization.",
        author: "Security Team",
      },
    ],
    []
  );

  const popular = useMemo(
    () => [
      {
        title: "Autonomous GPS Quadcopter for Disaster Management",
        abstract:
          "Sensor fusion + navigation primitives for safe flight in difficult zones. Emphasis on resilient operation under partial data.",
        author: "Engineering Lab",
      },
      {
        title: "IoT Smart Helmet with Accident + Alcohol Detection",
        abstract:
          "A safety-first telemetry pipeline that supports alerting, predictive detection, and dashboard reporting.",
        author: "Health Systems Group",
      },
      {
        title: "MANET Security Research for Mobile Networks",
        abstract:
          "Threat modeling and mitigation strategies for dynamic networks with a focus on reliability and performance.",
        author: "Cybersecurity Wing",
      },
    ],
    []
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Section 1: Publications (carousel effect) */}
      <section>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Publications
            </h1>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Cards with auto-changing visuals (every ~3–4 seconds).
            </p>
          </div>
          <div className="text-sm text-slate-500 font-semibold bg-slate-50 border border-slate-100 px-3 py-2 rounded-2xl">
            Auto carousel
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {publications.map((p, idx) => (
            <div
              key={p.title}
              className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft overflow-hidden hover:shadow-glow transition-shadow"
            >
              <div
                className={`h-40 bg-gradient-to-br ${carouselGradients[(imgIndex + idx) % carouselGradients.length]} border-b border-slate-100`}
              >
                <div className="h-full flex items-center justify-center">
                  <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
                    Publication #{idx + 1}
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-lg font-extrabold text-slate-900">{p.title}</div>
                <div className="mt-2 text-sm text-slate-600 leading-relaxed">{p.abstract}</div>
                <div className="mt-3 text-xs font-semibold text-slate-500">Author: {p.author}</div>
                <button className="mt-4 w-full rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow">
                  Read abstract
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Popular Research */}
      <section className="mt-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Popular Research
        </h2>
        <p className="mt-2 text-slate-600">
          Title, abstract, and author for quick scanning.
        </p>

        <div className="mt-7 grid lg:grid-cols-3 gap-4">
          {popular.map((r) => (
            <div
              key={r.title}
              className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
            >
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                <div className="text-xs font-bold text-slate-500">Featured</div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">{r.title}</div>
              </div>
              <div className="mt-3 text-sm text-slate-600 leading-relaxed">{r.abstract}</div>
              <div className="mt-4 text-xs font-semibold text-slate-500">By {r.author}</div>
              <div className="mt-5">
                <button className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-accent-pink hover:text-accent-pink transition-colors bg-white/70">
                  Request collaboration
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Future scope */}
      <section className="mt-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Future scope</h2>
        <p className="mt-2 text-slate-600">
          Upcoming directions for research students and collaborators.
        </p>

        <div className="mt-7 grid md:grid-cols-2 gap-4">
          {[
            {
              t: "Edge AI for Healthcare Devices",
              d: "Lightweight models that work offline with secure updates.",
            },
            {
              t: "Quantum-resistant Secure Voting",
              d: "Post-quantum cryptography exploration for verifiable voting systems.",
            },
            {
              t: "Autonomous Drone Navigation Enhancements",
              d: "Improved obstacle detection and energy-aware flight planning.",
            },
            {
              t: "MANET Security Under Adversarial Conditions",
              d: "Stronger mitigation strategies for dynamic threat models.",
            },
          ].map((x) => (
            <div
              key={x.t}
              className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
            >
              <div className="text-lg font-extrabold text-slate-900">{x.t}</div>
              <div className="mt-2 text-sm text-slate-600 leading-relaxed">{x.d}</div>
              <button className="mt-4 rounded-2xl bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow w-full">
                Get updates
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

