import React, { useContext, useMemo, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function OptionPill({ selected, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-bold transition-colors ${
        selected
          ? "bg-slate-900 text-white border-slate-900"
          : "bg-white/70 text-slate-700 border-slate-200 hover:border-accent-pink hover:text-accent-pink"
      }`}
    >
      {label}
    </button>
  );
}

export default function StudentApplyPage() {
  const { user, logout } = useContext(AuthContext);
  const [domain, setDomain] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const hardwareOptions = useMemo(
    () => ["IoT", "Electric Circuits", "Arduino", "VLSI / Embedded Systems", "Programming basics"],
    []
  );
  const softwareOptions = useMemo(
    () => ["Java / Advanced Java", "MERN Stack (MongoDB, Express, React, Node)", "Frontend / Backend / Database"],
    []
  );

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim()) return setStatus({ ok: false, text: "Name is required." });
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email." });
    if (!domain) return setStatus({ ok: false, text: "Select a domain (Hardware or Software)." });
    if (!selectedOption) return setStatus({ ok: false, text: "Select an option to continue." });

    try {
      setSubmitting(true);
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          domain,
          track: selectedOption,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to submit application.");
      }
      setStatus({ ok: true, text: "Application submitted successfully. We will contact you soon." });
    } catch (err) {
      setStatus({ ok: false, text: err.message || "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Student Apply</h1>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Select Hardware or Software. Then pick a specialization and submit your application.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => logout()}
            className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>

      <form onSubmit={submit} className="mt-8 rounded-3xl border border-slate-100 bg-white/70 backdrop-blur shadow-soft p-6">
        <div className="grid md:grid-cols-2 gap-4">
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
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-slate-700">Domain Selection</div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <OptionPill selected={domain === "Hardware"} label="Hardware" onClick={() => { setDomain("Hardware"); setSelectedOption(""); }} />
            <OptionPill selected={domain === "Software"} label="Software" onClick={() => { setDomain("Software"); setSelectedOption(""); }} />
          </div>
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-slate-700">
            {domain === "Hardware" ? "Hardware options" : domain === "Software" ? "Software options" : "Choose a domain to expand options"}
          </div>

          {domain && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(domain === "Hardware" ? hardwareOptions : softwareOptions).map((opt) => (
                <OptionPill
                  key={opt}
                  selected={selectedOption === opt}
                  label={opt}
                  onClick={() => setSelectedOption(opt)}
                />
              ))}
            </div>
          )}
        </div>

        {status && (
          <div
            className={`mt-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
              status.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            }`}
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-accent-pink via-purple-500 to-accent-blue text-white px-5 py-4 font-extrabold hover:shadow-glow transition-shadow disabled:opacity-60 disabled:hover:shadow-none"
        >
          {submitting ? "Submitting..." : "Submit application"}
        </button>

      </form>
    </div>
  );
}

