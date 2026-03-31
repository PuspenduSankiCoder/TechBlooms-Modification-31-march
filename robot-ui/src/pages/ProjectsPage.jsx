import React, { useRef } from "react";

function VideoHoverCard({ title, desc }) {
  const videoRef = useRef(null);

  return (
    <div className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft overflow-hidden group hover:shadow-glow transition-shadow">
      <div className="h-44 bg-slate-50 relative">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src="/Turbine.mp4"
          muted
          loop
          playsInline
          preload="metadata"
          // Start paused; we play/pause on hover
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(234,76,137,0.22),transparent_55%)]" />
      </div>
      <div
        className="p-5"
        onMouseEnter={() => videoRef.current?.play?.().catch(() => {})}
        onMouseLeave={() => {
          if (videoRef.current) videoRef.current.pause();
        }}
      >
        <div className="text-lg font-extrabold text-slate-900">{title}</div>
        <div className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</div>
        <button
          type="button"
          className="mt-4 w-full rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow"
        >
          View details
        </button>
      </div>
    </div>
  );
}

function ScrollCardRow({ items }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-3">
      {items.map((p) => (
        <div
          key={p.title}
          className="min-w-[300px] rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft overflow-hidden hover:shadow-glow transition-shadow"
        >
          <div className="h-36 bg-slate-50 relative">
            <video className="w-full h-full object-cover" src="/Turbine.mp4" muted loop playsInline preload="metadata" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(59,130,246,0.22),transparent_55%)]" />
          </div>
          <div className="p-5">
            <div className="font-extrabold text-slate-900">{p.title}</div>
            <div className="mt-2 text-sm text-slate-600 leading-relaxed">{p.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  const ongoing = [
    { title: "Ongoing: Smart Health Monitor", desc: "Real-time insights with low-cost wearable monitoring." },
    { title: "Ongoing: AI Crop Disease Detection", desc: "Drone imagery + ML for early crop disease diagnosis." },
    { title: "Ongoing: Autonomous GPS Quadcopter", desc: "Navigation + sensor fusion for disaster response." },
    { title: "Ongoing: Blockchain Secure Voting", desc: "Trustless voting flow with auditable records." },
  ];

  const featured = [
    { title: "Featured: IoT Smart Helmet", desc: "Accident + alcohol detection for motorbikes." },
    { title: "Featured: IoT Agriculture Hub", desc: "Sensor network + dashboards for farm health." },
    { title: "Featured: Secure MANET Research", desc: "Resilient routing and threat mitigation." },
    { title: "Featured: Research Publications", desc: "Co-authoring and publishing support." },
  ];

  const popular = [
    {
      title: "Popular: Smart Health Monitor",
      abstract: "A practical IoT + analytics pipeline for healthcare monitoring.",
      github: "https://github.com/",
      live: "https://example.com/",
      author: "Techblooms Team",
    },
    {
      title: "Popular: AI Crop Disease Detection",
      abstract: "A drone-first workflow for crop health classification.",
      github: "https://github.com/",
      live: "https://example.com/",
      author: "Research Faculty",
    },
    {
      title: "Popular: Autonomous Quadcopter",
      abstract: "Low-cost autonomous flight for hard-to-reach zones.",
      github: "https://github.com/",
      live: "https://example.com/",
      author: "Engineering Lab",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Section 1: Ongoing Projects */}
      <div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Ongoing Projects
            </h1>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Hover to autoplay preview videos. Built with smooth cards and soft glass shadows.
            </p>
          </div>
          <div className="text-sm text-slate-500 font-semibold bg-slate-50 border border-slate-100 px-3 py-2 rounded-2xl">
            Video hover play
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {ongoing.map((p) => (
            <VideoHoverCard key={p.title} title={p.title} desc={p.desc} />
          ))}
        </div>
      </div>

      {/* Section 2: Featured Projects */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Featured Projects
            </h2>
            <p className="mt-2 text-slate-600">Horizontal scroll cards with clean previews.</p>
          </div>
        </div>
        <div className="mt-7">
          <ScrollCardRow items={featured} />
        </div>
      </section>

      {/* Section 3: Popular Projects */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Popular Projects
            </h2>
            <p className="mt-2 text-slate-600">
              Click to redirect to GitHub or live hosted projects.
            </p>
          </div>
        </div>

        <div className="mt-7 grid lg:grid-cols-3 gap-4">
          {popular.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
            >
              <div className="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <video className="w-full h-32 object-cover" src="/Turbine.mp4" muted loop playsInline preload="metadata" />
              </div>
              <div className="mt-4 text-lg font-extrabold text-slate-900">{p.title}</div>
              <div className="mt-2 text-sm text-slate-600 leading-relaxed">{p.abstract}</div>
              <div className="mt-3 text-xs font-semibold text-slate-500">By {p.author}</div>
              <div className="mt-5 grid gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-accent-pink hover:text-accent-pink transition-colors bg-white/70 text-center"
                >
                  GitHub
                </a>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow text-center"
                >
                  Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

