"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { generateDemoCritique, exportToMarkdown } from "./utils/gemini";

export default function Home() {
  const modulesRef = useRef<HTMLDivElement>(null);
  
  // Demo states
  const [demoInput, setDemoInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDemoAudit = async () => {
    if (!demoInput.trim()) {
      alert("Please enter a belief to audit.");
      return;
    }
    setError("");
    setFeedback("");
    setIsLoading(true);

    try {
      const critique = await generateDemoCritique(demoInput);
      setFeedback(critique);
    } catch (err: any) {
      setError(err?.message || "Failed to generate feedback.");
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToModules = () => {
    if (modulesRef.current) {
      modulesRef.current.scrollIntoView({ behavior: "smooth" });
      // Defer focus to allow smooth scrolling animation to complete
      setTimeout(() => {
        modulesRef.current?.focus({ preventScroll: true });
      }, 800);
    }
  };


  return (
    <div className="relative min-h-screen bg-dot-pattern">
      {/* Background Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-purple-200/30 blur-3xl dark:bg-purple-900/10 animate-float-slow" />
        <div className="absolute top-[40%] -right-[10%] h-[600px] w-[600px] rounded-full bg-cyan-200/25 blur-3xl dark:bg-cyan-900/10 animate-float-medium" />
        <div className="absolute -bottom-[10%] left-[20%] h-[500px] w-[500px] rounded-full bg-rose-200/25 blur-3xl dark:bg-rose-900/10 animate-float-fast" />
      </div>

      {/* Hero Splashscreen */}
      <section 
        className="relative flex min-h-[85vh] w-full flex-col items-center justify-between py-12 px-4 text-center"
        aria-label="Welcome and Introduction"
      >
        <div className="h-2" aria-hidden="true" /> {/* Top Spacer to balance spacing */}

        <div className="max-w-4xl space-y-6 my-auto">
          {/* Playful Tag */}
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50/80 px-4 py-1.5 text-xs font-semibold text-nu-purple dark:border-purple-900/50 dark:bg-purple-950/40 dark:text-purple-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-nu-purple dark:bg-purple-400"></span>
            </span>
            Northwestern University
          </div>

          {/* Main Title Header */}
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 sm:text-7xl md:text-8xl dark:text-white">
            <span className="block text-nu-purple dark:text-purple-400 drop-shadow-sm">
              Assumption
            </span>
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-pink via-nu-purple to-accent-cyan dark:from-accent-pink dark:via-purple-400 dark:to-accent-cyan">
              Audit
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl font-bold tracking-wide text-zinc-600 sm:text-2xl dark:text-zinc-300">
            LRN_SCI 309-0/COMP_SCI 311-0
          </p>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
            An interactive learning hub designed to challenge how we think about disability, unpack assistive technology, and co-design inclusive making cultures.
          </p>


        </div>

        {/* Scroll Arrow Button */}
        <div className="pt-8">
          <button
            onClick={scrollToModules}
            className="flex flex-col items-center gap-2 p-3 text-nu-purple dark:text-purple-400 focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-all duration-300"
            aria-label="Scroll down to auditing modules"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Explore Modules</span>
            <svg
              className="h-8 w-8 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 14l-7 7-7-7M12 5v16"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Modules Selector Section */}
      <section
        ref={modulesRef}
        id="modules-section"
        tabIndex={-1}
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 focus:outline-none"
        aria-label="Interactive Auditing Modules"
      >
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Choose a Module to Audit
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base">
            Each module takes you through reading citations, interactive activities, and reflection checkpoints to audit and revise your assumptions.
          </p>
        </div>

        {/* 3 Buttons / Cards Navigation Grid */}
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
          {/* Card 1 */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-100 bg-white p-8 shadow-md hover:shadow-xl dark:border-purple-950/30 dark:bg-zinc-900 transition-all duration-300">
            {/* Playful colored top bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-accent-pink" />
            <div className="space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-accent-pink dark:bg-rose-950/20">
                {/* Custom SVG Icon 1 (disability / puzzle / shapes) */}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span className="block text-xs font-bold text-accent-pink uppercase tracking-widest">
                Module 01
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-accent-pink transition-colors">
                Situating Making, Accessibility, and Disability
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {/* Analyze what we historical count as "making," how disability intersects with creative spaces, and whose makerspaces we validate. */}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/modules/situating-making"
                className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-pink focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 transition-all duration-300 dark:bg-purple-950 dark:hover:bg-accent-pink"
                aria-label="Start Module 1: Situating Making, Accessibility, and Disability"
              >
                Start Auditing
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-100 bg-white p-8 shadow-md hover:shadow-xl dark:border-purple-950/30 dark:bg-zinc-900 transition-all duration-300">
            {/* Playful colored top bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-accent-cyan" />
            <div className="space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-accent-cyan dark:bg-cyan-950/20">
                {/* Custom SVG Icon 2 (assistive tech / hand / options) */}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <span className="block text-xs font-bold text-accent-cyan uppercase tracking-widest">
                Module 02
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-accent-cyan transition-colors">
                Assistive Tech, Accessibility, and Making
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {/* Investigate the opportunities and systemic challenges presented by assistive technology in makerspaces and community design labs. */}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/modules/opportunities-challenges"
                className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-cyan focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 transition-all duration-300 dark:bg-purple-950 dark:hover:bg-accent-cyan"
                aria-label="Start Module 2: Opportunities and Challenges with Assistive Technology, Accessibility, and Making"
              >
                Start Auditing
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-100 bg-white p-8 shadow-md hover:shadow-xl dark:border-purple-950/30 dark:bg-zinc-900 transition-all duration-300">
            {/* Playful colored top bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-accent-amber" />
            <div className="space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-accent-amber dark:bg-amber-950/20">
                {/* Custom SVG Icon 3 (innovations / bulb / gear) */}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-7.072 0z" />
                </svg>
              </div>
              <span className="block text-xs font-bold text-accent-amber uppercase tracking-widest">
                Module 03
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-accent-amber transition-colors">
                Innovations in Accessible Making
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {/* Discover modern co-design methods, DIY tactile graphics, open hardware tools, and future trends of inclusive making. */}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/modules/innovations"
                className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-amber focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 transition-all duration-300 dark:bg-purple-950 dark:hover:bg-accent-amber"
                aria-label="Start Module 3: Innovations in Accessible Making"
              >
                Start Auditing
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Mini Audit Process Demo Section */}
        <div className="mt-20 rounded-3xl border border-purple-100 bg-purple-50/30 p-8 dark:border-purple-950/20 dark:bg-purple-950/5">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 space-y-4">
              <h3 className="text-2xl font-bold text-nu-purple dark:text-purple-400">
                What is an "Assumption Audit"?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                When designing assistive technologies, makers often make assumptions about who uses them and how.
              </p>
              <ol className="space-y-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-nu-purple text-[10px] text-white">1</span>
                  Identify an assumption you hold about makers/users.
                </li>
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-nu-purple text-[10px] text-white">2</span>
                  Engage with course readings, arguments, and real-world cases.
                </li>
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-nu-purple text-[10px] text-white">3</span>
                  Revise your assumption to be more inclusive and future-focused.
                </li>
              </ol>
            </div>

            <div className="md:w-1/2 w-full bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-purple-950/20 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                Try it out now!
              </h4>
              <div className="space-y-3">
                <div>
                  <label htmlFor="demo-input" className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-1">
                    Write a belief about makerspaces (e.g. "Makerspaces are accessible to anyone"):
                  </label>
                  <input
                    id="demo-input"
                    type="text"
                    placeholder="e.g. Makerspaces are automatically open to everyone."
                    value={demoInput}
                    onChange={(e) => setDemoInput(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-nu-purple"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleDemoAudit}
                  disabled={isLoading}
                  className="w-full rounded-xl bg-nu-purple py-3 text-xs font-bold text-white hover:bg-nu-purple-dark focus:outline-none focus:ring-2 focus:ring-accent-amber transition-colors disabled:opacity-50"
                >
                  {isLoading ? "Auditing belief..." : "Start Demo Audit"}
                </button>

                {isLoading && (
                  <div className="flex items-center justify-center py-2 gap-2 text-xs font-semibold text-nu-purple dark:text-purple-400" role="status" aria-live="polite">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    AI is auditing your assumption...
                  </div>
                )}

                {error && (
                  <p className="text-xs text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-950/20 p-3 rounded-xl border border-red-200 dark:border-red-900/40">
                    ⚠️ {error}
                  </p>
                )}

                {feedback && (
                  <div className="mt-4 rounded-xl bg-purple-50/60 p-4 border border-purple-100 dark:bg-purple-950/10 dark:border-purple-900/40 text-xs text-zinc-750 dark:text-zinc-300 transition-all">
                    <h5 className="font-extrabold text-nu-purple dark:text-purple-400 mb-1">🔍 Audited Insight:</h5>
                    <p className="leading-relaxed whitespace-pre-wrap">{feedback}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => exportToMarkdown("Demo-Audit", demoInput, "", feedback)}
                        className="px-3 py-1.5 bg-white border border-purple-200 text-nu-purple dark:bg-zinc-800 dark:border-zinc-700 dark:text-purple-300 rounded font-bold hover:bg-purple-50 text-[10px]"
                      >
                        Export Demo Audit (.md)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDemoInput("");
                          setFeedback("");
                          setError("");
                        }}
                        className="text-[10px] text-zinc-500 hover:text-nu-purple underline ml-auto"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
