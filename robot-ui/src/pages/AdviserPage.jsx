import React from "react";

const advisers = [
  { name: "Phillip Bradford", expertise: "Smart Agriculture • IoT • Research Leadership", contact: "bradford@techblooms.example", emoji: "🧠" },
  { name: "Soummyo Priyo Chattopadhyay", expertise: "Healthcare Analytics • IoT Monitoring", contact: "chattopadhyay@techblooms.example", emoji: "🩺" },
  { name: "Rahul Das", expertise: "Embedded Systems • VLSI • Microcontrollers", contact: "rahul@techblooms.example", emoji: "🧩" },
  { name: "Ayesha Rahman", expertise: "Cybersecurity • Threat Modeling • Secure Systems", contact: "ayesha@techblooms.example", emoji: "🛡️" },
  { name: "Vikram Rao", expertise: "Drone Navigation • Sensor Fusion • GPS Autonomy", contact: "vikram@techblooms.example", emoji: "🛩️" },
  { name: "Sana Khan", expertise: "Web Platforms • Full-stack Delivery • Product UI/UX", contact: "sana@techblooms.example", emoji: "💻" },
];

export default function AdviserPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Advisers</h1>
      <p className="mt-2 text-slate-600 max-w-2xl">
        A grid of facilitators who can mentor students on projects, research, and skill building.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {advisers.map((a) => (
          <div
            key={a.name}
            className="rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-5 hover:shadow-glow transition-shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-pink/20 via-purple-500/15 to-accent-blue/20 border border-slate-100 flex items-center justify-center text-2xl">
                {a.emoji}
              </div>
              <div className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                Faculty
              </div>
            </div>
            <div className="mt-4 text-lg font-extrabold text-slate-900">{a.name}</div>
            <div className="mt-2 text-sm text-slate-600 leading-relaxed">{a.expertise}</div>
            <div className="mt-4 text-xs font-semibold text-slate-500">{a.contact}</div>
            <a
              href={`mailto:${a.contact}`}
              className="mt-5 block w-full rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-bold hover:shadow-glow transition-shadow text-center"
            >
              Contact
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

