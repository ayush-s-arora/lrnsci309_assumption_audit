"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { generateFeedback, exportToMarkdown } from "../../utils/gemini";

export default function Innovations() {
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

  // Simulation State
  const [simStep, setSimStep] = useState(1);
  const [simChoices, setSimChoices] = useState<{ [key: string]: string }>({});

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
      const context = "Focuses on innovations in accessible making, specifically co-design ethics and practices (Mankoff et al. 2010), tactile and multisensory making, participatory design loops (Hartman et al. 2020), and centering the disabled user as an active partner.";
      const feedback = await generateFeedback(
        "Module 3: Innovations in Accessible Making",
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
    if (selectedAnswer === 3) {
      setQuizFeedback("Correct! Co-design practices explicitly center disabled individuals as primary experts throughout the entire design loop, ensuring devices meet actual lived needs.");
    } else {
      setQuizFeedback("Not quite. Remember that 'designing with, not for' shifts the power dynamic. Try again!");
    }
  };

  const handleSimChoice = (role: string, value: string) => {
    setSimChoices(prev => ({ ...prev, [role]: value }));
    setSimStep(prev => prev + 1);
  };

  const resetSim = () => {
    setSimChoices({});
    setSimStep(1);
  };



  return (
    <div className="relative min-h-screen pb-24 bg-dot-pattern">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-[60px] left-0 h-1.5 bg-accent-amber z-50 transition-all duration-100" 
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
              <span className="text-accent-amber font-bold">Module 3</span>
            </li>
          </ol>
        </nav>

        {/* Header Block */}
        <div className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-accent-amber dark:bg-amber-950/20">
              Module 03 • Inclusive Design
            </span>

          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            Innovations in Accessible Making
          </h1>
          <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
            How do we design *with* disabled students instead of *for* them? Discover tactile graphics, participatory co-design models, and open makerspace frameworks.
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
              Discover how scholars define new methods to share design authority.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-amber-50 text-accent-amber dark:bg-amber-950/20">
                    Mankoff et al. (2010)
                  </span>
                  <span className="text-[10px] text-zinc-400">Paper</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">"Accessibility in DIY Cultures"</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-accent-amber pl-2 py-0.5 dark:text-zinc-400">
                  "Disabled makers have always hacked their own gear. Participatory design means providing tools that adapt to their engineering efforts."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Mankoff discusses the long tail of assistive technology—where niche user requests are ignored by commercial systems but easily created by makers.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-purple-50 text-nu-purple dark:bg-purple-950/20">
                    Hartman et al. (2020)
                  </span>
                  <span className="text-[10px] text-zinc-400">Co-Design Guide</span>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">"Tactile and Multisensory Making"</h3>
                <blockquote className="mt-2 text-xs italic text-zinc-500 border-l-2 border-nu-purple pl-2 py-0.5 dark:text-zinc-400">
                  "Tactile grids and audio multimeters don't just help blind students; they teach visual students to build clean, multi-modal interfaces."
                </blockquote>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Reviews methods to make physics and engineering tools multi-sensory. When we design for disability, we build stronger structures for everyone.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Case Study / Interactive Activity */}
          <section className="space-y-6" aria-labelledby="sec-activity">
            <h2 id="sec-activity" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Interactive Co-Design Simulation
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Participatory co-design requires building a team with diverse perspectives. Build your team below to co-design an accessible physics lab compass.
            </p>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              {simStep === 1 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-nu-purple dark:text-purple-400">Step 1: Choose the Lived-Experience Expert</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Who should set the design criteria for the tactile lab compass?</p>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleSimChoice("user", "Blind student who needs to read orientation")}
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      A blind physics student who needs to read magnetic orientations.
                    </button>
                    <button
                      onClick={() => handleSimChoice("user", "An engineer who read a textbook on blindness")}
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      A sighted engineer who researched tactile graphics on Wikipedia.
                    </button>
                  </div>
                </div>
              )}

              {simStep === 2 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-nu-purple dark:text-purple-400">Step 2: Choose the Feedback Modality</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">How will the device transmit orientation data?</p>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleSimChoice("feedback", "Multisensory (audio sound clicks + physical 3D dial)")}
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      Multisensory: A mechanical 3D physical pointer combined with audio click intervals.
                    </button>
                    <button
                      onClick={() => handleSimChoice("feedback", "Mobile App Screen only")}
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      Visual app screen displaying numbers.
                    </button>
                  </div>
                </div>
              )}

              {simStep === 3 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-green-700 dark:text-green-400">🎉 Simulation Complete!</h4>
                  <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-750 text-xs space-y-2">
                    <p><strong>Your Team Config:</strong></p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Expert Advisor: <span className="font-semibold text-accent-amber">{simChoices.user}</span></li>
                      <li>Feedback Mode: <span className="font-semibold text-accent-amber">{simChoices.feedback}</span></li>
                    </ul>

                    {simChoices.user.includes("Blind student") && simChoices.feedback.includes("Multisensory") ? (
                      <p className="mt-3 text-green-700 font-semibold bg-green-50 p-2 rounded dark:bg-green-950/20 dark:text-green-400">
                        Excellent Co-design Choice! By centering the blind student as the expert and opting for a multisensory output, your device is functional and highly unlikely to be abandoned.
                      </p>
                    ) : (
                      <p className="mt-3 text-amber-700 font-semibold bg-amber-50 p-2 rounded dark:bg-amber-950/20 dark:text-amber-400">
                        Design Vulnerability Identified: Sighted designers who don't co-design with blind users often build visual-heavy interfaces (or flat touchscreens) that are unusable. Press Reset to try again.
                      </p>
                    )}
                  </div>
                  <button
                    onClick={resetSim}
                    className="mt-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-amber"
                  >
                    Reset Simulation
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Section 3: Interactive Self Check */}
          <section className="space-y-6" aria-labelledby="sec-quiz">
            <div className="rounded-2xl border border-amber-100 bg-amber-50/20 p-8 dark:border-amber-950/20 dark:bg-amber-950/5">
              <h2 id="sec-quiz" className="text-xl font-bold text-zinc-950 dark:text-white">
                Self-Check: Co-Design Ethics
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Test your understanding of the readings.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  What defines a "participatory co-design" methodology in the context of assistive technology?
                </legend>

                <div className="space-y-2">
                  {[
                    "Hiring a consulting firm to test a finished plastic prototype.",
                    "Creating a YouTube video demonstrating how to assemble the tool.",
                    "Downloading pre-designed models from repositories like Thingiverse.",
                    "Centering the disabled user as an active, paid partner throughout all ideation, iteration, and evaluation phases."
                  ].map((answer, index) => (
                    <label
                      key={index}
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAnswer === index
                          ? "border-accent-amber bg-amber-50/50 dark:bg-amber-950/20"
                          : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="q3"
                        value={index}
                        checked={selectedAnswer === index}
                        onChange={() => setSelectedAnswer(index)}
                        disabled={quizSubmitted}
                        className="mt-1 accent-accent-amber"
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
                    disabled={quizSubmitted && selectedAnswer === 3}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-amber transition-colors disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-amber"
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
                      className="text-xs text-zinc-500 hover:text-accent-amber underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {quizFeedback && (
                  <p 
                    className={`mt-4 rounded-lg p-3 text-xs font-medium leading-relaxed ${
                      selectedAnswer === 3 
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
              Conclude the audit by thinking about the relationship between disabled makers and engineering communities.
            </p>

            <form onSubmit={handleAuditSubmit} className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900">
              <div className="space-y-2">
                <label htmlFor="baseline-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 1: Baseline Assumption (What baseline assumptions do standard makerspaces hold about who possesses technical design expertise?)
                </label>
                <textarea
                  id="baseline-input"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder="e.g., I assumed sighted, non-disabled engineers should teach disabled users how to build assistive tools."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-amber"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="revision-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 2: Revised Assumption (How does centering disabled students as design experts shift your final co-design project approach?)
                </label>
                <textarea
                  id="revision-input"
                  rows={3}
                  value={revisedAssumption}
                  onChange={(e) => setRevisedAssumption(e.target.value)}
                  placeholder="e.g., Disabled students are active engineers of their own environments. Inclusive making requires sharing power, designing with, and valuing lived experience as technical expertise."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-amber"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-accent-amber py-3 text-xs font-bold text-zinc-950 hover:bg-amber-500 hover:text-white transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 disabled:opacity-50"
              >
                {isLoading ? "Generating Critique..." : "Submit Assumption Audit"}
              </button>

              {isLoading && (
                <div className="flex items-center justify-center py-2 gap-2 text-xs font-semibold text-accent-amber" role="status" aria-live="polite">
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
                      By acknowledging disabled students as technical leads and active creators, you help dismantle the medicalized model of disability. You've audited how this affects the future of making culture nationally and globally!
                    </p>
                  </div>

                  {aiFeedback && (
                    <div className="border-t border-green-200 pt-3 dark:border-green-900/50">
                      <h5 className="font-extrabold text-accent-amber uppercase tracking-wider text-[10px] mb-1">🤖 AI Tutor Insight:</h5>
                      <p className="leading-relaxed whitespace-pre-wrap text-zinc-750 dark:text-zinc-300 bg-white/70 p-3 rounded-lg dark:bg-zinc-900/60">{aiFeedback}</p>
                    </div>
                  )}

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => exportToMarkdown("Module 3: Innovations in Accessible Making", initialAssumption, revisedAssumption, aiFeedback)}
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
              href="/modules/opportunities-challenges"
              className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-nu-purple"
            >
              ← Back to Module 2
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-amber transition-colors dark:bg-purple-950"
            >
              Back to Home Page ↑
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
