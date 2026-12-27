"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Toggle dark mode"
      onClick={toggle}
      className={`relative inline-flex h-8 w-14 items-center rounded-full border border-line transition-colors ${dark ? "bg-zinc-800" : "bg-accent"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="absolute left-1.5 h-4 w-4 text-white">
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="absolute right-1.5 h-4 w-4 text-white">
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`relative z-10 h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${dark ? "translate-x-0.5" : "translate-x-[26px]"}`} />
    </button>
  );
}
