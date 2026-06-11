"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { generateFeedback, exportToMarkdown } from "../../utils/gemini";

export default function OpportunitiesChallenges() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Form State
  const [initialAssumption, setInitialAssumption] = useState("");
  const [revisedAssumption, setRevisedAssumption] = useState("");
  const [isAudited, setIsAudited] = useState(false);

  // AI State
  const [aiFeedback, setAiFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  // Self Check Quiz State
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Activity State
  const [selectedFactor, setSelectedFactor] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!initialAssumption || !revisedAssumption) {
      alert("Please fill in both baseline and revised assumptions to complete your audit.");
      return;
    }
    setIsAudited(true);
    setApiError("");
    setAiFeedback("");
    setIsLoading(true);

    try {
      const context = "Focuses on the opportunities and challenges of assistive tech, specifically the trade-off of 'easy to make but hard to use' in DIY settings (Buehler et al. 2015 study), fragility, user abandonment, co-design relational models vs transactional savior models, and Hurst's focus on side-by-side design.";
      const feedback = await generateFeedback(
        "Module 2: Assistive Tech, Accessibility, and Making",
        initialAssumption,
        revisedAssumption,
        context
      );
      setAiFeedback(feedback);
    } catch (err: any) {
      setApiError(err?.message || "Failed to generate AI feedback.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) {
      setQuizFeedback("Please select an answer first.");
      return;
    }
    setQuizSubmitted(true);
    if (selectedAnswer === 1) {
      setQuizFeedback("Correct! Buehler et al. found that DIY 3D-printed assistive technologies are often aesthetically pleasing but fragile, lack adjustability, and do not fit individual anatomical variations, leading to high abandonment rates.");
    } else {
      setQuizFeedback("Not quite. Reflect on the physical qualities of 3D-printed PLA/ABS plastic and the lack of clinical customization. Try again!");
    }
  };



  return (
    <div className="relative min-h-screen pb-24 bg-dot-pattern">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-[60px] left-0 h-1.5 bg-accent-cyan z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
            <li>
              <Link href="/" className="hover:text-nu-purple">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-zinc-500">Modules</span>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-accent-cyan font-bold">Module 2</span>
            </li>
          </ol>
        </nav>

        {/* Header Block */}
        <div className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-accent-cyan dark:bg-cyan-950/20">
              Module 02 • Technology Critique
            </span>

          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            Opportunities & Challenges with Assistive Tech
          </h1>
          <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
            Unpacking the "hype" around 3D-printed prosthetics, why custom assistive tools fail in daily life, and how to co-design with users instead of designing "for" them.
          </p>
        </div>

        {/* Main Content Columns */}
        <div className="mt-12 space-y-12">
          {/* Section 1: Course Readings & Theoretical Framework */}
          <section className="space-y-6" aria-labelledby="sec-readings">
            <h2 id="sec-readings" className="text-2xl font-bold text-zinc-950 dark:text-white">
              1. Reading Foundations
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              We look closely at empirical studies that contrast the ease of fabrication with the reality of daily usage.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-cyan-50 text-accent-cyan dark:bg-cyan-950/20">
                    Buehler et al. (2015)
                  </span>
                  <span className="text-[10px] text-zinc-400">CHI Citation</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">"Easy to Make but Hard to Use"</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-accent-cyan pl-2 py-0.5 dark:text-zinc-400">
                  "DIY assistive technology often suffers from rapid physical wear, lack of expert sizing, and poor fit, causing high abandonment rates."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  This study reviews the limits of standard 3D printers, stressing that engineering files downloaded online rarely replace customized clinical orthotics.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-purple-50 text-nu-purple dark:bg-purple-950/20">
                    Hurst & Tobias (2011)
                  </span>
                  <span className="text-[10px] text-zinc-400">Conference Paper</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">"Empowering Users with DIY AT"</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-nu-purple pl-2 py-0.5 dark:text-zinc-400">
                  "The value of DIY is not in mass production, but in the highly customized iterative loop involving the user as a primary designer."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Hurst argues that makerspaces offer unique benefits when therapists and disabled end-users design devices side-by-side.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Case Study / Interactive Activity */}
          <section className="space-y-6" aria-labelledby="sec-activity">
            <h2 id="sec-activity" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Interactive Activity: The Abandonment Matrix
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Select one of the factors below to see why a child might abandon a 3D-printed mechanical hand after a week of usage.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setSelectedFactor("ergonomics")}
                className={`p-5 rounded-2xl border text-left transition-all ${
                  selectedFactor === "ergonomics"
                    ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                    : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <span className="text-xl" aria-hidden="true">🌡️</span>
                <h4 className="font-bold text-xs mt-2 dark:text-white">Ergonomics & Skin Heat</h4>
                <p className="text-[11px] text-zinc-400 mt-1">Bulk plastic traps heat and sweats against the skin.</p>
              </button>

              <button
                onClick={() => setSelectedFactor("durability")}
                className={`p-5 rounded-2xl border text-left transition-all ${
                  selectedFactor === "durability"
                    ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                    : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <span className="text-xl" aria-hidden="true">💥</span>
                <h4 className="font-bold text-xs mt-2 dark:text-white">Material Fragility</h4>
                <p className="text-[11px] text-zinc-400 mt-1">3D prints break along layer lines during typical playground play.</p>
              </button>

              <button
                onClick={() => setSelectedFactor("social")}
                className={`p-5 rounded-2xl border text-left transition-all ${
                  selectedFactor === "social"
                    ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                    : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <span className="text-xl" aria-hidden="true">🤝</span>
                <h4 className="font-bold text-xs mt-2 dark:text-white">Lack of Custom Fitting</h4>
                <p className="text-[11px] text-zinc-400 mt-1">No occupational therapist in loop means bad alignment or muscle strain.</p>
              </button>
            </div>

            {selectedFactor && (
              <div className="rounded-xl bg-cyan-50/40 p-4 border border-cyan-100 dark:bg-cyan-950/10 dark:border-cyan-900/40 text-xs text-zinc-700 dark:text-zinc-300 transition-all">
                {selectedFactor === "ergonomics" && (
                  <p><strong>Ergonomics Critique:</strong> Most online models (like e-NABLE designs) use rigid PLA plastic. Without soft silicone padding or breathable channels, they are hot, heavy, and cause skin irritation. Co-design requires considering long-term wearability, not just initial fabrication cost.</p>
                )}
                {selectedFactor === "durability" && (
                  <p><strong>Durability Critique:</strong> While cheap to print (under $5 of plastic), the time investment is high. If a finger joint snaps at school, a student cannot fix it themselves, rendering the device useless until someone prints a replacement part. This highlights the vulnerability of DIY maintenance chains.</p>
                )}
                {selectedFactor === "social" && (
                  <p><strong>Clinical Critique:</strong> Prosthetic fitting is an expert medical field. Designing "for" someone without understanding their biological pivot point or skin integrity leads to devices that sit in drawers. True "access" is a relationship, not an artifact.</p>
                )}
              </div>
            )}
          </section>

          {/* Section 3: Interactive Self Check */}
          <section className="space-y-6" aria-labelledby="sec-quiz">
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/20 p-8 dark:border-cyan-950/20 dark:bg-cyan-950/5">
              <h2 id="sec-quiz" className="text-xl font-bold text-zinc-950 dark:text-white">
                Self-Check: easy to make, hard to use
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Test your understanding of the readings.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  What is a main reason that DIY 3D-printed assistive technologies have high rates of abandonment?
                </legend>

                <div className="space-y-2">
                  {[
                    "They are too expensive to reprint if they are lost.",
                    "They are fragile, uncomfortable, and not customized with clinical expertise.",
                    "They require specialized coding skills to activate.",
                    "No libraries are willing to host the open-source files."
                  ].map((answer, index) => (
                    <label
                      key={index}
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAnswer === index
                          ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                          : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="q2"
                        value={index}
                        checked={selectedAnswer === index}
                        onChange={() => setSelectedAnswer(index)}
                        disabled={quizSubmitted}
                        className="mt-1 accent-accent-cyan"
                      />
                      <span className="text-xs text-zinc-700 dark:text-zinc-300">
                        {answer}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4 pt-2">
                  <button
                    onClick={handleQuizSubmit}
                    disabled={quizSubmitted && selectedAnswer === 1}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-cyan transition-colors disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-cyan"
                  >
                    Submit Answer
                  </button>
                  {quizSubmitted && (
                    <button
                      onClick={() => {
                        setSelectedAnswer(null);
                        setQuizSubmitted(false);
                        setQuizFeedback("");
                      }}
                      className="text-xs text-zinc-500 hover:text-accent-cyan underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {quizFeedback && (
                  <p 
                    className={`mt-4 rounded-lg p-3 text-xs font-medium leading-relaxed ${
                      selectedAnswer === 1 
                        ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400" 
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                    }`}
                    role="alert"
                  >
                    {quizFeedback}
                  </p>
                )}
              </fieldset>
            </div>
          </section>

          {/* Section 4: The Core Assumption Audit */}
          <section className="space-y-6" aria-labelledby="sec-audit">
            <h2 id="sec-audit" className="text-2xl font-bold text-zinc-950 dark:text-white">
              3. Audit Your Assumption
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Reflect on the contrast between the engineering excitement of "making" and the daily lived experiences of disabled users.
            </p>

            <form onSubmit={handleAuditSubmit} className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900">
              <div className="space-y-2">
                <label htmlFor="baseline-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 1: Baseline Assumption (What assumptions do designers hold about the immediate usefulness of cheap, DIY assistive devices?)
                </label>
                <textarea
                  id="baseline-input"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder="e.g., I assumed that because 3D printed hands cost $10 to make, they are automatically a perfect option for disabled children."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="revision-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 2: Revised Assumption (How does Buehler's critique change how you evaluate DIY assistive technologies?)
                </label>
                <textarea
                  id="revision-input"
                  rows={3}
                  value={revisedAssumption}
                  onChange={(e) => setRevisedAssumption(e.target.value)}
                  placeholder="e.g., Assistive technology is relational, not just transactional. Devices must involve clinical fittings, customizable ergonomics, and user-led co-design to be sustainable."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-accent-cyan py-3 text-xs font-bold text-white hover:bg-cyan-600 transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 disabled:opacity-50"
              >
                {isLoading ? "Generating Critique..." : "Submit Assumption Audit"}
              </button>

              {isLoading && (
                <div className="flex items-center justify-center py-2 gap-2 text-xs font-semibold text-accent-cyan" role="status" aria-live="polite">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Contacting Gemini API for academic audit feedback...
                </div>
              )}

              {apiError && (
                <div className="rounded-xl bg-red-50 p-4 border border-red-200 dark:bg-red-950/20 dark:border-red-900/50 text-xs text-red-800 dark:text-red-400" role="alert">
                  <h4 className="font-bold mb-1">⚠️ Feedback Error</h4>
                  <p className="leading-relaxed">{apiError}</p>
                </div>
              )}

              {isAudited && (
                <div className="mt-4 rounded-xl bg-green-50 p-4 border border-green-200 dark:bg-green-950/20 dark:border-green-900/50 text-xs text-green-800 dark:text-green-400 space-y-3" role="alert">
                  <div>
                    <h4 className="font-bold mb-1">✅ Audit Logged for LRN_SCI 309!</h4>
                    <p className="leading-relaxed">
                      By acknowledging that "easy to make does not mean easy to use," you move from a designer-centric savior mindset to a user-centric co-design model. Consider how this will shape your final design projects.
                    </p>
                  </div>

                  {aiFeedback && (
                    <div className="border-t border-green-200 pt-3 dark:border-green-900/50">
                      <h5 className="font-extrabold text-accent-cyan uppercase tracking-wider text-[10px] mb-1">🤖 AI Tutor Insight:</h5>
                      <p className="leading-relaxed whitespace-pre-wrap text-zinc-750 dark:text-zinc-300 bg-white/70 p-3 rounded-lg dark:bg-zinc-900/60">{aiFeedback}</p>
                    </div>
                  )}

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => exportToMarkdown("Module 2: Assistive Tech, Accessibility, and Making", initialAssumption, revisedAssumption, aiFeedback)}
                      className="px-3 py-1.5 bg-white border border-green-300 text-green-800 dark:bg-zinc-800 dark:text-green-300 rounded font-bold hover:bg-green-100"
                    >
                      Export Reflection (.md)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInitialAssumption("");
                        setRevisedAssumption("");
                        setAiFeedback("");
                        setApiError("");
                        setIsAudited(false);
                      }}
                      className="px-3 py-1.5 bg-transparent text-green-700 dark:text-green-400 underline hover:text-green-900"
                    >
                      Start New Audit
                    </button>
                  </div>
                </div>
              )}
            </form>
          </section>

          {/* Module Navigators */}
          <div className="flex justify-between items-center border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <Link
              href="/modules/situating-making"
              className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-nu-purple"
            >
              ← Back to Module 1
            </Link>
            <Link
              href="/modules/innovations"
              className="flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-cyan transition-colors dark:bg-purple-950"
            >
              Go to Module 3 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
