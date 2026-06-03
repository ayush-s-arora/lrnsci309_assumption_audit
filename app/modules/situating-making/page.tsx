"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
export default function SituatingMaking() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Form State
  const [initialAssumption, setInitialAssumption] = useState("");
  const [revisedAssumption, setRevisedAssumption] = useState("");
  const [isAudited, setIsAudited] = useState(false);

  // Self Check Quiz State
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [quizSubmitted, setQuizSubmitted] = useState(false);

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

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!initialAssumption || !revisedAssumption) {
      alert("Please fill in both the baseline and revised assumptions to complete your audit.");
      return;
    }
    setIsAudited(true);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) {
      setQuizFeedback("Please select an answer first.");
      return;
    }
    setQuizSubmitted(true);
    if (selectedAnswer === 2) {
      setQuizFeedback("Correct! Debbie Chachra argues that glorifying physical 'making' over-values extraction and construction while de-valuing 'care-work' (education, healthcare, maintenance) which is essential to society.");
    } else {
      setQuizFeedback("Not quite. Consider what kind of labor (physical fabrication vs. care-giving/maintenance) is highlighted when we only praise 'making'. Try again!");
    }
  };



  return (
    <div className="relative min-h-screen pb-24 bg-dot-pattern">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-[60px] left-0 h-1.5 bg-accent-pink z-50 transition-all duration-100" 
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
              <span className="text-accent-pink font-bold">Module 1</span>
            </li>
          </ol>
        </nav>

        {/* Header Block */}
        <div className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-accent-pink dark:bg-rose-950/20">
              Module 01 • Social Foundations
            </span>

          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            Situating Making, Accessibility, and Disability
          </h1>
          <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
            How do history, culture, and power shapes who we design for, who gets to call themselves a "maker," and how we conceptualize disability?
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
              Scholarly reviews challenge us to look beyond the "hype" of makerspaces and examine who is excluded by default. Take a look at these foundational arguments:
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-rose-50 text-accent-pink dark:bg-rose-950/20">
                    Chachra (2015)
                  </span>
                  <span className="text-[10px] text-zinc-400">Essay</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">"Why I am Not a Maker"</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-accent-pink pl-2 py-0.5 dark:text-zinc-400">
                  "By describing the things we make as the only valuable output, we de-value care, maintenance, teaching, and community building."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Chachra argues that the "maker" identity is gendered and class-coded, centering construction and ignoring the critical maintenance labor that keeps societies functional.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-purple-50 text-nu-purple dark:bg-purple-950/20">
                    Hamraie (2017)
                  </span>
                  <span className="text-[10px] text-zinc-400">Book Citation</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Building Access: Universal Design</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-nu-purple pl-2 py-0.5 dark:text-zinc-400">
                  "Epistemic activism challenges spaces designed for a 'normate' user template and calls for relational care."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Hamraie traces how military standards defined "normal" bodies, and how disabled activists redefined architectures of public spaces by making their own modifications.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Case Study / Interactive Activity */}
          <section className="space-y-6" aria-labelledby="sec-activity">
            <h2 id="sec-activity" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Interactive Activity: Barrier Mapping
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Below is a virtual representation of a standard community makerspace. Click on different zones to explore potential accessibility barriers.
            </p>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Zone A */}
                <button
                  onClick={() => alert("Barrier 1: Tool Stations are usually 36-40 inches high, making them inaccessible for wheelchair users. Most 3D printers and laser cutters don't have screen reader controls or audio feedback.")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-center hover:border-accent-pink hover:scale-[1.02] transition-all"
                  aria-label="Zone 1: Tool Benches and Heavy Machinery. Click to view barriers."
                >
                  <span className="text-2xl" aria-hidden="true">🛠️</span>
                  <span className="font-bold text-xs mt-2 dark:text-white">Zone 1: Benches & Machinery</span>
                  <span className="text-[10px] text-zinc-400 mt-1">Click to analyze barrier</span>
                </button>

                {/* Zone B */}
                <button
                  onClick={() => alert("Barrier 2: Standard software (CAD, slicing software) is heavily visual and lacks keyboard navigation pathways or alternative text setups for blind/low-vision coders.")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-center hover:border-accent-pink hover:scale-[1.02] transition-all"
                  aria-label="Zone 2: CAD Software & Computing. Click to view barriers."
                >
                  <span className="text-2xl" aria-hidden="true">💻</span>
                  <span className="font-bold text-xs mt-2 dark:text-white">Zone 2: Software Design CAD</span>
                  <span className="text-[10px] text-zinc-400 mt-1">Click to analyze barrier</span>
                </button>

                {/* Zone C */}
                <button
                  onClick={() => alert("Barrier 3: Loud CNC mills, solder-fume hazards, and dynamic setups can create sensory overload or chemical sensitivities without clear zones or communication tools.")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-center hover:border-accent-pink hover:scale-[1.02] transition-all"
                  aria-label="Zone 3: Environment & Social Climate. Click to view barriers."
                >
                  <span className="text-2xl" aria-hidden="true">📣</span>
                  <span className="font-bold text-xs mt-2 dark:text-white">Zone 3: Sensory & Social Climate</span>
                  <span className="text-[10px] text-zinc-400 mt-1">Click to analyze barrier</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section 3: Interactive Self Check */}
          <section className="space-y-6" aria-labelledby="sec-quiz">
            <div className="rounded-2xl border border-rose-100 bg-rose-50/20 p-8 dark:border-rose-950/20 dark:bg-rose-950/5">
              <h2 id="sec-quiz" className="text-xl font-bold text-zinc-950 dark:text-white">
                Self-Check: Revaluating Making
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Test your understanding of the readings.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  According to Debbie Chachra, what is a primary limitation of identifying solely as a "maker"?
                </legend>

                <div className="space-y-2">
                  {[
                    "Making doesn't use enough high-tech computer manufacturing.",
                    "It requires too much training for simple assembly tools.",
                    "It values construction/extraction above necessary maintenance and care work.",
                    "It forces people to buy expensive commercial software licenses."
                  ].map((answer, index) => (
                    <label
                      key={index}
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAnswer === index
                          ? "border-accent-pink bg-rose-50/50 dark:bg-rose-950/20"
                          : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="q1"
                        value={index}
                        checked={selectedAnswer === index}
                        onChange={() => setSelectedAnswer(index)}
                        disabled={quizSubmitted}
                        className="mt-1 accent-accent-pink"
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
                    disabled={quizSubmitted && selectedAnswer === 2}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-pink transition-colors disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-pink"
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
                      className="text-xs text-zinc-500 hover:text-accent-pink underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {quizFeedback && (
                  <p 
                    className={`mt-4 rounded-lg p-3 text-xs font-medium leading-relaxed ${
                      selectedAnswer === 2 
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
              Use this workspace to document your initial understanding, critique it with the arguments from Chachra and Hamraie, and write an audited revision.
            </p>

            <form onSubmit={handleAuditSubmit} className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900">
              <div className="space-y-2">
                <label htmlFor="baseline-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 1: Baseline Assumption (What did you originally assume about who makerspaces are open to?)
                </label>
                <textarea
                  id="baseline-input"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder="e.g., I assumed makerspaces are democratizing because anyone can walk in and use 3D printers."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-pink"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="revision-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 2: Revised Assumption (How does Chachra's critique of the 'maker' label shift your perspective?)
                </label>
                <textarea
                  id="revision-input"
                  rows={3}
                  value={revisedAssumption}
                  onChange={(e) => setRevisedAssumption(e.target.value)}
                  placeholder="e.g., Makerspaces inherit societal bias. True accessibility requires valuing maintenance and care work, rather than just physical fabrication."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-pink"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-accent-pink py-3 text-xs font-bold text-white hover:bg-rose-600 transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400"
              >
                Submit Assumption Audit
              </button>

              {isAudited && (
                <div className="mt-4 rounded-xl bg-green-50 p-4 border border-green-200 dark:bg-green-950/20 dark:border-green-900/50 text-xs text-green-800 dark:text-green-400" role="alert">
                  <h4 className="font-bold mb-1">✅ Audit Logged for LRN_SCI 309!</h4>
                  <p className="leading-relaxed">
                    By contrasting physical construction with care work, you are auditing the core values of making cultures. Think about how this alters the way you would design a physical workspace nationally or globally.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => alert(`Saved data:\nBaseline: ${initialAssumption}\nRevised: ${revisedAssumption}`)}
                      className="px-3 py-1.5 bg-white border border-green-300 text-green-800 dark:bg-zinc-800 dark:text-green-300 rounded font-bold hover:bg-green-100"
                    >
                      Export Reflection
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInitialAssumption("");
                        setRevisedAssumption("");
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
              href="/"
              className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-nu-purple"
            >
              ← Back to Home
            </Link>
            <Link
              href="/modules/opportunities-challenges"
              className="flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-pink transition-colors dark:bg-purple-950"
            >
              Go to Module 2 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
