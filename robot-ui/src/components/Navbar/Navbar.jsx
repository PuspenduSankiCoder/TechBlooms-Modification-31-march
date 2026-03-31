import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Dropdown({ label, open, onToggle, children }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-accent-pink transition-colors"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span>{label}</span>
        <span className="text-xs text-slate-500">⌄</span>
      </button>
      {open && (
        <div
          className="absolute left-0 mt-3 w-56 rounded-xl bg-white/90 backdrop-blur border border-slate-100 shadow-soft p-2 z-30"
          role="menu"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openExplore, setOpenExplore] = useState(false);
  const [openHire, setOpenHire] = useState(false);
  const shellRef = useRef(null);

  const activePath = useMemo(() => location.pathname, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!shellRef.current) return;
      if (shellRef.current.contains(e.target)) return;
      setOpenExplore(false);
      setOpenHire(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const goto = (path) => {
    setMobileOpen(false);
    setOpenExplore(false);
    setOpenHire(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-slate-900 logo-script"
            aria-label="Techblooms Home"
          >
            Techblooms
          </Link>

          <nav className="hidden md:flex items-center gap-6" ref={shellRef}>
            <Dropdown
              label="Explore"
              open={openExplore}
              onToggle={() => {
                setOpenExplore((v) => !v);
                setOpenHire(false);
              }}
            >
              <button
                type="button"
                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold ${
                  activePath === "/projects" ? "text-accent-pink" : "text-slate-700"
                }`}
                onClick={() => goto("/projects")}
              >
                Projects
              </button>
              <button
                type="button"
                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold ${
                  activePath === "/research-papers" ? "text-accent-pink" : "text-slate-700"
                }`}
                onClick={() => goto("/research-papers")}
              >
                Research Papers
              </button>
              <div className="border-t border-slate-100 my-2" />
              <button
                type="button"
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold"
                onClick={() => {
                  setOpenExplore(false);
                  setOpenHire(true);
                }}
              >
                Hire Talent <span className="text-xs text-slate-400">(opens →)</span>
              </button>
            </Dropdown>

            <Dropdown
              label="Hire Talent"
              open={openHire}
              onToggle={() => {
                setOpenHire((v) => !v);
                setOpenExplore(false);
              }}
            >
              <button
                type="button"
                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold ${
                  activePath === "/hire/student-apply" ? "text-accent-pink" : "text-slate-700"
                }`}
                onClick={() => goto("/hire/student-apply")}
              >
                Student Apply
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold"
                onClick={() => navigate("/developer-hired")}
              >
                Developer Hired (future)
              </button>
              <button
                type="button"
                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold ${
                  activePath === "/adviser" ? "text-accent-pink" : "text-slate-700"
                }`}
                onClick={() => goto("/adviser")}
              >
                Adviser
              </button>
              <button
                type="button"
                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-semibold ${
                  activePath === "/workshops" ? "text-accent-pink" : "text-slate-700"
                }`}
                onClick={() => goto("/workshops")}
              >
                Workshop
              </button>
            </Dropdown>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => goto("/signup")}
              className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-semibold hover:shadow-glow transition-shadow"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => goto("/login")}
              className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Log In
            </button>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="text-slate-800 font-bold">{mobileOpen ? "×" : "≡"}</span>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-4 rounded-2xl border border-slate-100 bg-white/90 backdrop-blur shadow-soft p-3">
            <div className="grid gap-2">
              <button
                type="button"
                className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
                onClick={() => {
                  setOpenExplore(false);
                  setOpenHire(false);
                  navigate("/projects");
                  setMobileOpen(false);
                }}
              >
                Explore: Projects
              </button>
              <button
                type="button"
                className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
                onClick={() => goto("/research-papers")}
              >
                Explore: Research Papers
              </button>
              <button
                type="button"
                className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
                onClick={() => goto("/hire/student-apply")}
              >
                Hire Talent: Student Apply
              </button>
              <button
                type="button"
                className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
                onClick={() => goto("/adviser")}
              >
                Adviser
              </button>
              <button
                type="button"
                className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
                onClick={() => goto("/workshops")}
              >
                Workshop
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-semibold hover:shadow-glow transition-shadow"
                onClick={() => goto("/signup")}
              >
                Sign Up
              </button>
              <button
                type="button"
                className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors"
                onClick={() => goto("/login")}
              >
                Log In
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

