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
      setQuizFeedback(
        "Correct! Participatory co-design makes disabled users into active design partners throughout the process, instead of treating them like people who only test a finished product."
      );
    } else {
      setQuizFeedback(
        "Not quite. Think about the differences between designing for disabled users after a problem has already been defined versus designing with disabled users as experts from the very beginning of the whole design process."
      );
    }
  };

  const handleSimChoice = (role: string, value: string) => {
    setSimChoices((prev) => ({ ...prev, [role]: value }));
    setSimStep((prev) => prev + 1);
  };

  const resetSim = () => {
    setSimChoices({});
    setSimStep(1);
  };

  return (
    <div className="relative min-h-screen pb-24 bg-dot-pattern">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-[60px] left-0 h-1.5 bg-accent-amber z-30 transition-all duration-100"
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
            How do we design <em>with</em> disabled students instead of <em>for</em> them?
            This module explores accessible making innovations through co-design, multisensory tools,
            and course examples that challenge who actually gets treated like a technical expert.
          </p>
        </div>

        {/* Main Content Columns */}
        <div className="mt-12 space-y-12">
          {/* Section 0: Framing the Module */}
          <section className="space-y-6" aria-labelledby="sec-framing">
            <h2 id="sec-framing" className="text-2xl font-bold text-zinc-950 dark:text-white">
              0. Framing the Innovation Question
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Accessible innovation is about more than just creating a newer tool, a better
              prototype, or a clever workaround. The main question is whether the
              people most affected by the design actually have real authority in understanding the problem,
              developing the solution, and revising it over time. Do they have a real, dedicated role?
            </p>

            <div className="rounded-2xl border-l-4 border-accent-amber bg-amber-50/50 px-6 py-5 dark:bg-amber-950/15">
              <p className="text-lg font-semibold italic leading-snug text-zinc-800 dark:text-zinc-200">
                &ldquo;Innovation only becomes access when it works for real users in real contexts.&rdquo;
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-accent-amber">Co-design</h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Disabled users help define the problem and success criteria along the way instead of only testing the final prototype.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-accent-amber">Multisensory access</h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Information is communicated through multiple channels, including vision, sound, smell, touch, and spatial layout.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-accent-amber">Context of use</h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A tool must work in multiple scenarios, such as inside the actual classroom, makerspace, lab, or daily environment where people need to use it.
                </p>
              </div>
            </div>
          </section>

          {/* Section 1: Course Readings & Theoretical Framework */}
          <section className="space-y-6" aria-labelledby="sec-readings">
            <h2 id="sec-readings" className="text-2xl font-bold text-zinc-950 dark:text-white">
              1. Reading Foundations
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              These sources and media from the course frame accessible making as questions of design authority:
              Who defines the problem, whose expertise counts, and how is access tested beyond the prototype stage.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-amber-50 text-accent-amber dark:bg-amber-950/20">
                    Hamraie & Fritsch
                  </span>
                  <span className="text-[10px] text-zinc-400">Reading</span>
                </div>

                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">
                  Crip Technoscience Manifesto
                </h3>

                <p className="mt-2 text-xs italic text-zinc-500 border-l-2 border-accent-amber pl-2 py-0.5 dark:text-zinc-400">
                  Key idea: Accessible innovation depends on shared design authority, not simply on technical novelty.
                </p>

                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Use this source to explain why disabled students, makers, and users should
                  be treated as design experts instead of just passive recipients of assistive technology.
                </p>

                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Hamraie, Aimi, and Kelly Fritsch. “Crip Technoscience Manifesto.” Catalyst: Feminism, Theory, Technoscience, vol. 5, no. 1, 1 Apr. 2019, pp. 1–34. Available at:{" "}
                    <a
                      href="https://catalystjournal.org/index.php/catalyst/article/view/29607/24772"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-amber underline break-all"
                    >
                      https://catalystjournal.org/index.php/catalyst/article/view/29607/24772
                    </a>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-purple-950/20 dark:bg-zinc-900 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-purple-50 text-nu-purple dark:bg-purple-950/20">
                    Bar-El et al.
                  </span>
                  <span className="text-[10px] text-zinc-400">Demo Paper</span>
                </div>

                <h3 className="font-bold text-zinc-900 dark:text-white text-sm">
                  Tangicraft: A Multimodal Interface for Minecraft
                </h3>

                <p className="mt-2 text-xs italic text-zinc-500 border-l-2 border-nu-purple pl-2 py-0.5 dark:text-zinc-400">
                  Key idea: Tangicraft makes Minecraft more accessible for children with visual impairments through two prototypes: a haptic wearable that gives nonvisual feedback and tangible blocks that connect physical building to the Minecraft world.
                  This example shows accessible making as a combination of multisensory feedback, construction, and collaboration.
                </p>

                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  Use this source to connect accessible making to tactile interfaces,
                  multisensory STEM tools, accessible makerspaces, and other innovation
                  examples from the weekly assignments.
                </p>

                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Bar-El, David, et al. “Tangicraft: A Multimodal Interface for Minecraft.” 8 Oct. 2018, pp. 456–458. Available at:{" "}
                    <a
                      href="https://doi.org/10.1145/3234695.3241031"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-amber underline break-all"
                    >
                      https://doi.org/10.1145/3234695.3241031
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Optional Embedded Source */}
          <section className="space-y-6" aria-labelledby="sec-media">
            <h2 id="sec-media" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Course Example: Accessible Making in Practice
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Using the readings above, consider how accessible making works in practice when tools combine technical design, lived expertise, and multisensory interaction.
            </p>

            <div className="rounded-2xl border border-dashed border-accent-amber/50 bg-amber-50/30 p-6 dark:bg-amber-950/10">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Mini Case: Tangicraft as Accessible Making
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Tangicraft uses haptic feedback and tangible blocks to make Minecraft more accessible
                for children with visual impairments. Rather than treating access as only a software
                setting, it connects physical making, touch, speech, and collaboration.
              </p>

              <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <p className="text-xs font-bold text-accent-amber">
                  Reflection Question
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Who has design authority in this example: the maker, the institution, or
                  the disabled user? How can you tell?
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Case Study / Interactive Activity */}
          <section className="space-y-6" aria-labelledby="sec-activity">
            <h2 id="sec-activity" className="text-2xl font-bold text-zinc-950 dark:text-white">
              3. Interactive Activity: Co-Design Decision Point
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Participatory co-design requires building a team with diverse forms of expertise.
              Build your team below to co-design an accessible physics lab compass.
            </p>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              {simStep === 1 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-nu-purple dark:text-purple-400">
                    Step 1: Choose the Lived-Experience Expert
                  </h4>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Who should help set the design criteria for the tactile lab compass?
                  </p>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSimChoice(
                          "user",
                          "Blind student who needs to read orientation"
                        )
                      }
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      A blind physics student who needs to read magnetic orientations.
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSimChoice(
                          "user",
                          "Sighted engineer who researched blindness"
                        )
                      }
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      A sighted engineer who researched tactile graphics but has not tested
                      the tool with blind students.
                    </button>
                  </div>
                </div>
              )}

              {simStep === 2 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-nu-purple dark:text-purple-400">
                    Step 2: Choose the Feedback Modality
                  </h4>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    How will the device transmit orientation data?
                  </p>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSimChoice(
                          "feedback",
                          "Multisensory output with audio and tactile feedback"
                        )
                      }
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      Multisensory: a physical pointer or tactile dial combined with audio feedback.
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSimChoice("feedback", "Visual screen only")
                      }
                      className="text-left text-xs bg-white dark:bg-zinc-800 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent-amber"
                    >
                      Visual-only: a screen displaying orientation numbers.
                    </button>
                  </div>
                </div>
              )}

              {simStep === 3 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-green-700 dark:text-green-400">
                    Simulation Complete
                  </h4>

                  <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs space-y-2">
                    <p>
                      <strong>Your Team Configuration:</strong>
                    </p>

                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        Expert Advisor:{" "}
                        <span className="font-semibold text-accent-amber">
                          {simChoices.user}
                        </span>
                      </li>
                      <li>
                        Feedback Mode:{" "}
                        <span className="font-semibold text-accent-amber">
                          {simChoices.feedback}
                        </span>
                      </li>
                    </ul>

                    {simChoices.user.includes("Blind student") &&
                      simChoices.feedback.includes("Multisensory") ? (
                      <p className="mt-3 text-green-700 font-semibold bg-green-50 p-2 rounded dark:bg-green-950/20 dark:text-green-400">
                        Strong co-design choice. By centering the blind student as a design
                        expert and using multisensory feedback, the tool is more likely to
                        support access in practice rather than only looking innovative in a demo.
                      </p>
                    ) : (
                      <p className="mt-3 text-amber-700 font-semibold bg-amber-50 p-2 rounded dark:bg-amber-950/20 dark:text-amber-400">
                        Design vulnerability identified. A tool can appear technically advanced
                        while still relying on visual assumptions or excluding the people who
                        know the access problem best. Reset and try again.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={resetSim}
                    className="mt-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-amber"
                  >
                    Reset Simulation
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Section 4: Interactive Self Check */}
          <section className="space-y-6" aria-labelledby="sec-quiz">
            <h2 id="sec-quiz" className="text-2xl font-bold text-zinc-950 dark:text-white">
              4. Self-Check: Co-Design Ethics
            </h2>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/20 p-8 dark:border-amber-950/20 dark:bg-amber-950/5">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Test your understanding of the readings.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  What defines a participatory co-design methodology in the context of
                  accessible making?
                </legend>

                <div className="space-y-2">
                  {[
                    "Testing a finished prototype with disabled users after the design is already complete.",
                    "Publishing an assembly tutorial so anyone can copy the tool.",
                    "Choosing the newest technical features before asking who will use the device.",
                    "Centering disabled users as active design partners throughout ideation, iteration, and evaluation."
                  ].map((answer, index) => (
                    <label
                      key={index}
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${selectedAnswer === index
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
                    type="button"
                    onClick={handleQuizSubmit}
                    disabled={quizSubmitted && selectedAnswer === 3}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-amber transition-colors disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-amber"
                  >
                    Submit Answer
                  </button>

                  {quizSubmitted && (
                    <button
                      type="button"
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
                    className={`mt-4 rounded-lg p-3 text-xs font-medium leading-relaxed ${selectedAnswer === 3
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

          {/* Section 5: The Core Assumption Audit */}
          <section className="space-y-6" aria-labelledby="sec-audit">
            <h2 id="sec-audit" className="text-2xl font-bold text-zinc-950 dark:text-white">
              5. Document Your Innovation Audit
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Use this workspace to document your initial understanding, critique it using
              the course sources above, and write an audited design principle for future
              accessible making work.
            </p>

            <form
              onSubmit={handleAuditSubmit}
              className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900"
            >
              <div className="space-y-2">
                <label
                  htmlFor="baseline-input"
                  className="block text-xs font-bold text-zinc-700 dark:text-zinc-300"
                >
                  Step 1: Baseline Assumption
                </label>

                <textarea
                  id="baseline-input"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder="e.g., I originally assumed that the most innovative accessible tools are the ones with the newest or most advanced technology."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-amber"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="revision-input"
                  className="block text-xs font-bold text-zinc-700 dark:text-zinc-300"
                >
                  Step 2: Revised Assumption
                </label>

                <textarea
                  id="revision-input"
                  rows={3}
                  value={revisedAssumption}
                  onChange={(e) => setRevisedAssumption(e.target.value)}
                  placeholder="e.g., Accessible innovation is less about novelty and more about whether disabled users shape the design process, test tools in real contexts, and have power to revise the solution."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-amber"
                  required
                />
              </div>

              {/*
                Future LLM call:
                This is the best place to generate reflection feedback.
                The LLM could check whether the student's revised assumption is specific,
                connected to course content, and usable as a future design principle.
              */}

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
                      By revising your assumption about accessible innovation, you are
                      connecting technical design to co-design, lived expertise, and real
                      contexts of use.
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

            {/* Section-Specific Citation */}
              <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <p className="text-[10px] text-zinc-400 italic">
                  <strong>Source:</strong> Holmes, Kat. <em>Mismatch: How Inclusion Shapes Design</em>. MIT Press, 2018. This audit activity draws on Holmes's framing of exclusion as a mismatch between people and designed systems.
                </p>
              </div>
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
