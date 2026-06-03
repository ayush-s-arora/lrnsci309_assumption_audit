"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-purple-100 bg-zinc-50 py-8 dark:border-purple-950/20 dark:bg-zinc-950/40 text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo & Course */}
          <div className="text-center md:text-left">
            <p className="text-sm font-bold text-nu-purple dark:text-purple-400">
              Assumption Audit
            </p>
            <p className="text-xs text-zinc-500 mt-1 dark:text-zinc-400">
              LRN_SCI 309: Situating Making, Accessibility, and Disability
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              School of Education and Social Policy (SESP) • Northwestern University
            </p>
          </div>

          {/* Module Quicklinks */}
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold">
            <Link href="/modules/situating-making" className="hover:text-nu-purple dark:hover:text-purple-400">
              1. Situating Making
            </Link>
            <span className="text-zinc-300 dark:text-zinc-800" aria-hidden="true">•</span>
            <Link href="/modules/opportunities-challenges" className="hover:text-nu-purple dark:hover:text-purple-400">
              2. Assistive Tech
            </Link>
            <span className="text-zinc-300 dark:text-zinc-800" aria-hidden="true">•</span>
            <Link href="/modules/innovations" className="hover:text-nu-purple dark:hover:text-purple-400">
              3. Innovations
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-purple-100/50 pt-4 text-center text-[10px] text-zinc-400 dark:border-purple-950/10 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} Northwestern University. Built for LRN_SCI 309 to promote inclusive, accessible making practices globally and nationally.</p>
          <p className="mt-1">Designed with accessibility as a priority (WCAG 2.1 AAA Contrast & Screen Reader Compatible).</p>
        </div>
      </div>
    </footer>
  );
};
