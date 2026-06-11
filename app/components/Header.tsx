"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccessibility } from "./AccessibilityProvider";

export const Header: React.FC = () => {
  const {
    theme,
    contrast,
    fontSize,
    toggleTheme,
    toggleContrast,
    cycleFontSize,
  } = useAccessibility();

  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-purple-100 bg-white/80 backdrop-blur-md dark:border-purple-950/40 dark:bg-zinc-950/80 transition-colors duration-300">
      {/* Skip to Main Content Link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400"
            aria-label="Assumption Audit home page"
          >
            <div className="flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-nu-purple text-xs font-bold text-white transition-transform group-hover:scale-105 dark:bg-purple-600">
                AA
              </span>
              <span className="text-lg font-extrabold tracking-tight text-nu-purple dark:text-purple-400">
                Assumption Audit
              </span>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              LRN_SCI 309-0/COMP_SCI 311-0 • Northwestern University
            </span>
          </Link>
        </div>

        {/* Desktop Access Toolbar */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Navigation Links */}
          <nav className="mr-6 flex items-center gap-4 text-sm font-medium">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-full transition-colors ${
                pathname === "/"
                  ? "bg-purple-50 text-nu-purple dark:bg-purple-950/50 dark:text-purple-400"
                  : "text-zinc-600 hover:text-nu-purple dark:text-zinc-300 dark:hover:text-purple-400"
              }`}
            >
              Home
            </Link>
            <div
              className="relative"
              ref={dropdownRef}
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-zinc-600 hover:text-nu-purple dark:text-zinc-300 dark:hover:text-purple-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                Modules
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {/* Dropdown menu */}
              <div
                className={`absolute right-0 top-full mt-1 w-64 origin-top-right rounded-xl border border-zinc-100 bg-white p-2 shadow-lg ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900 transition-all duration-200 ${
                  dropdownOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto block"
                    : "opacity-0 -translate-y-1 pointer-events-none hidden"
                }`}
              >
                <Link
                  href="/modules/situating-making"
                  onClick={() => setDropdownOpen(false)}
                  className="block rounded-lg px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  1. Situating Making & Disability
                </Link>
                <Link
                  href="/modules/opportunities-challenges"
                  onClick={() => setDropdownOpen(false)}
                  className="block rounded-lg px-3 py-2 mt-1 text-xs font-semibold text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  2. Assistive Tech & Making
                </Link>
                <Link
                  href="/modules/innovations"
                  onClick={() => setDropdownOpen(false)}
                  className="block rounded-lg px-3 py-2 mt-1 text-xs font-semibold text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  3. Innovations in Accessible Making
                </Link>
              </div>
            </div>
          </nav>

          {/* Accessibility Settings Toolbar */}
          <div className="flex items-center gap-1.5 rounded-full border border-purple-100/80 bg-purple-50/40 p-1 dark:border-purple-950/40 dark:bg-purple-950/10">
            {/* Font Size Adjuster */}
            <button
              onClick={cycleFontSize}
              className="flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-zinc-700 hover:bg-purple-100/50 dark:text-zinc-300 dark:hover:bg-purple-950/50"
              aria-label={`Change font size. Current: ${fontSize}`}
              title="Change Text Size"
            >
              <span className="text-zinc-400">A</span>
              <span className="text-sm">A+</span>
              <span className="rounded bg-nu-purple/10 px-1.5 py-0.5 text-[10px] text-nu-purple dark:bg-purple-400/20 dark:text-purple-400">
                {fontSize === "normal" ? "100%" : fontSize === "large" ? "115%" : "130%"}
              </span>
            </button>

            {/* High Contrast Toggle */}
            <button
              onClick={toggleContrast}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                contrast === "high"
                  ? "bg-zinc-950 text-yellow-400 border border-yellow-400"
                  : "text-zinc-700 hover:bg-purple-100/50 dark:text-zinc-300 dark:hover:bg-purple-950/50"
              }`}
              aria-label={contrast === "high" ? "Disable high contrast mode" : "Enable high contrast mode"}
              title="High Contrast Mode"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" />
                <path d="M12 2a10 10 0 0 0 0 20V2z" fill="currentColor" />
              </svg>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              disabled={contrast === "high"}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                theme === "dark" && contrast === "normal"
                  ? "bg-purple-900 text-purple-200"
                  : "text-zinc-700 hover:bg-purple-100/50 dark:text-zinc-300 dark:hover:bg-purple-950/50 disabled:opacity-30 disabled:cursor-not-allowed"
              }`}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={contrast === "high" ? "Unavailable in high contrast mode" : "Toggle Dark Mode"}
            >
              {theme === "dark" ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m2.828 9.9a5 5 0 117.072 0l-7.072 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu and settings toggles */}
        <div className="flex items-center gap-2 md:hidden">

          {/* Quick theme + contrast toggles on mobile */}
          <button
            onClick={toggleContrast}
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300"
            aria-label="Toggle Contrast"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" stroke="currentColor" />
              <path d="M12 2a10 10 0 0 0 0 20V2z" fill="currentColor" />
            </svg>
          </button>

          <button
            onClick={cycleFontSize}
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-zinc-700 dark:text-zinc-300"
            aria-label="Cycle Font Size"
          >
            A+
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100 focus:outline-none dark:text-zinc-400 dark:hover:bg-zinc-800"
            aria-expanded={menuOpen}
            aria-label="Toggle main menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <div className="border-t border-purple-50 bg-white p-4 shadow-inner dark:border-purple-950/40 dark:bg-zinc-950 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Home
            </Link>
            <div className="h-px bg-zinc-100 dark:bg-zinc-900" />
            <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Module List
            </span>
            <Link
              href="/modules/situating-making"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              1. Situating Making, Accessibility, and Disability
            </Link>
            <Link
              href="/modules/opportunities-challenges"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              2. Opportunities & Challenges of Assistive Tech
            </Link>
            <Link
              href="/modules/innovations"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-purple-50 hover:text-nu-purple dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              3. Innovations in Accessible Making
            </Link>

            <div className="h-px bg-zinc-100 dark:bg-zinc-900" />

            <div className="flex items-center justify-between px-3 py-1">
              <span className="text-xs font-semibold text-zinc-500">Dark Mode</span>
              <button
                onClick={toggleTheme}
                disabled={contrast === "high"}
                className="rounded bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {theme === "dark" ? "On" : "Off"}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
