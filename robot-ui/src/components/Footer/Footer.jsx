import React from "react";
import { Link } from "react-router-dom";

const SocialIcon = ({ label, href }) => {
  return (
    <a
      href={href}
      className="w-9 h-9 rounded-full border border-slate-200 inline-flex items-center justify-center hover:border-accent-pink hover:text-accent-pink transition-colors"
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <span className="text-sm font-bold">{label[0]}</span>
    </a>
  );
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="text-slate-900 font-bold mb-3">Techblooms</div>
            <div className="text-slate-600 text-sm max-w-xs">
              Discover innovation, research opportunities, and skill-based learning.
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold text-slate-900 mb-3">Links</div>
            <div className="flex flex-col gap-2 text-slate-600">
              <a href="/" className="hover:text-accent-pink transition-colors">
                About
              </a>
              <a href="/" className="hover:text-accent-pink transition-colors">
                Careers
              </a>
              <a href="/" className="hover:text-accent-pink transition-colors">
                Support
              </a>
              <a href="/" className="hover:text-accent-pink transition-colors">
                Privacy
              </a>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold text-slate-900 mb-3">Explore</div>
            <div className="flex flex-col gap-2 text-slate-600">
              <Link to="/projects" className="hover:text-accent-pink transition-colors">
                Projects
              </Link>
              <Link to="/research-papers" className="hover:text-accent-pink transition-colors">
                Research Papers
              </Link>
              <Link
                to="/hire/student-apply"
                className="hover:text-accent-pink transition-colors"
              >
                Hire Talent
              </Link>
            </div>
          </div>

          <div>
            <div className="font-semibold text-slate-900 mb-3">Social</div>
            <div className="flex gap-3">
              <SocialIcon label="G" href="https://github.com/" />
              <SocialIcon label="I" href="https://www.linkedin.com/" />
              <SocialIcon label="X" href="https://twitter.com/" />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-slate-600">
          <div>© {new Date().getFullYear()} Techblooms. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="/" className="hover:text-accent-pink transition-colors">
              Terms
            </a>
            <a href="/" className="hover:text-accent-pink transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

