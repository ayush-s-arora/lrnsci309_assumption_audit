"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { generateFeedback, exportToMarkdown } from "../../utils/gemini";

export default function SituatingMaking() {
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
      alert("Please fill in both the baseline and revised assumptions to complete your audit.");
      return;
    }
    setIsAudited(true);
    setApiError("");
    setAiFeedback("");
    setIsLoading(true);

    try {
      const context = "Focuses on deconstructing medical label paradigms vs the social/political model, Stella Young's critique of inspiration porn, and the linear spectrum fallacy vs multi-dimensional capabilities.";
      const feedback = await generateFeedback(
        "Module 1: Situating Making, Accessibility, and Disability",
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
      setQuizFeedback("Correct! The linear 'mild-to-severe' model incorrectly assumes that an individual's support requirements drop or climb uniformly across all life areas, when real functional profiles fluctuate independently by task and environment.");
    } else {
      setQuizFeedback("Not quite. Consider how a simple one-dimensional scale treats a person's body as a static checklist instead of looking at environmental interactions. Try again!");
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
            Critical background parameters: Deconstructing medical labels and structural barriers to prepare for inclusive workspace design.
          </p>
        </div>

        {/* Main Content Columns */}
        <div className="mt-12 space-y-12">
          
          {/* Section 0: Priming the Module (Background Context) */}
          <section className="space-y-6" aria-labelledby="sec-briefing">
            <h2 id="sec-briefing" className="text-2xl font-bold text-zinc-950 dark:text-white">
              0. Analytical Background: Deconstructing the Disability Concept
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Before you access the following material, you must first challenge common institutional assumptions regarding how disability operates.
            </p>

            <div className="space-y-4">
              {/* Concept 1: The Identity vs Medical Condition Tension */}
              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-zinc-800">A</span>
                  The Tension Between Identity and Medical Diagnosis
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A major point of confusion for design engineers is treating disability exclusively as a clinical diagnosis or medical anomaly to fix. Critical access studies show that disability functions simultaneously as a political identity and a shared cultural history. When designers treat a user strictly as a clinical patient, they overlook the community structures, social networks, and peer-led learning styles that disabled creators bring into collaborative environments.
                </p>
                {/* Section-Specific Citation */}
                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Disability Wisdom Consulting. (2019). Is Disability a Spectrum?. <em>Disability Wisdom Blog</em>. Available at: <a href="https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline">https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/</a>
                  </p>
                </div>
              </div>

              {/* Concept 2: The Multivariate Reality vs Linear Spectrum Fallacy */}
              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-zinc-800">B</span>
                  The Multi-Dimensional Model vs. The Linear Fallacy
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Institutional systems often utilize a linear spectrum model—ranking individuals along a basic line from &quot;mild&quot; to &quot;severe&quot; limitations. This approach introduces structural design errors. Human capacities do not scale on a single gradient. An individual may experience high environmental barriers in fine motor planning while remaining entirely unaffected in cognitive processing or audio navigation. Viewing access profiles as a multi-variate field helps designers create flexible tools instead of broad, ineffective accommodations.
                </p>
                {/* Section-Specific Citation */}
                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Disability Wisdom Consulting. (2019). Is Disability a Spectrum?. <em>Disability Wisdom Blog</em>. Available at: <a href="https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline">https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/</a>
                  </p>
                </div>
              </div>

              {/* Concept 3: The Threat of the Mild Label */}
              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-zinc-800">C</span>
                  The Threat of Gatekeeping and the &quot;Mild&quot; Classification
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Applying reductive classifications carries significant real-world risks. When an individual&apos;s condition is labeled as &quot;mild,&quot; institutions frequently use that label to justify gatekeeping—denying access to assistive technology, workspace modifications, or legal accommodations. This approach ignores how small, unaddressed obstacles stack up over time, creating severe exhaustion and exclusion for a creator navigating a poorly configured studio environment.
                </p>
                {/* Section-Specific Citation */}
                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Disability Wisdom Consulting. (2019). Is Disability a Spectrum?. <em>Disability Wisdom Blog</em>. Available at: <a href="https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline">https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/</a>
                  </p>
                </div>
              </div>

              {/* Concept 4: The Critique of Inspiration Porn */}
              <div className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-zinc-800">D</span>
                  The Critique of &quot;Inspiration Porn&quot; and the Social Model
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A major barrier to authentic accessibility is the objectification of disabled people to inspire non-disabled people. This phenomenon reduces complex individuals to motivational symbols while ignoring the actual social, physical, and environmental barriers that exclude them. True inclusion requires a shift toward the social model of disability—realizing that people are disabled by local design failures (such as stairs or inaccessible software) rather than their bodies.
                </p>
                {/* Section-Specific Citation */}
                <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source:</strong> Young, S. (2014). I&apos;m not your inspiration, thank you very much. <em>TEDxSydney</em>. Available at: <a href="https://www.youtube.com/watch?v=8K9Gg164Bsw" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline">https://www.youtube.com/watch?v=8K9Gg164Bsw</a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 1: Academic Literature Embeds */}
          <section className="space-y-6" aria-labelledby="sec-media">
            <h2 id="sec-media" className="text-2xl font-bold text-zinc-950 dark:text-white">
              1. Required Literature & Media: Architectural & Curricular Frameworks
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Now that you have reviewed the core analytical aspects of disability, examine how researchers map the expansion of digital fabrication spaces and student-centered learning structures.
            </p>

            <div className="space-y-8">
              {/* PDF Document Embed */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                  Research Document: Purdue University J-PEER Archive
                </h3>
                <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 h-[500px] w-full bg-white">
                  <iframe
                    src="https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=1099&context=jpeer"
                    className="w-full h-full"
                    title="Purdue J-PEER Research PDF"
                    allow="autoplay"
                  />
                </div>
                {/* PDF Specific Citation */}
                <div className="mt-2 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Source Framework:</strong> Analysis of digital tools, community infrastructures, and student-centered growth spaces retrieved from: Martin, L. (2015). The Promise of the Maker Movement for Education. <em>Journal of Pre-College Engineering Education Research (J-PEER)</em>, 5(1), Article 4. Available at: <a href="https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=1099&context=jpeer" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline text-xs break-all">https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=1099&context=jpeer</a>
                  </p>
                </div>
              </div>

              {/* YouTube Video Embed */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                  Supplementary Lab Media Panel
                </h3>
                <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-black aspect-video">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/smuPbBX0ljw"
                    title="Supplementary Video Player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                {/* Video Specific Citation */}
                <div className="mt-2 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Media Link:</strong> Instructional panel regarding design and accessibility options inside collaborative frameworks. Watch at: <a href="https://www.youtube.com/watch?v=smuPbBX0ljw" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline text-xs break-all">https://www.youtube.com/watch?v=smuPbBX0ljw</a>
                  </p>
                </div>
              </div>

              {/* TED Video Embed */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                  Keynote Media: Stella Young TED Talk
                </h3>
                <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-black aspect-video">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/8K9Gg164Bsw"
                    title="Stella Young TED Video Player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                {/* TED Specific Citation */}
                <div className="mt-2 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <p className="text-[10px] text-zinc-400 italic">
                    <strong>Media Link:</strong> Structural critique of objectification and physical design infrastructure models. Watch directly at: <a href="https://www.youtube.com/watch?v=8K9Gg164Bsw" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline text-xs break-all">https://www.ted.com/talks/stella_young_i_m_not_your_inspiration_thank_you_very_much</a>
                  </p>
                </div>
              </div>
            </div>
          </section>


          {/* Section 2: Interactive Quiz */}
          <section className="space-y-6" aria-labelledby="sec-quiz">
            <div className="rounded-2xl border border-rose-100 bg-rose-50/20 p-8 dark:border-rose-950/20 dark:bg-rose-950/5">
              <h2 id="sec-quiz" className="text-xl font-bold text-zinc-950 dark:text-white">
                Self-Check: Challenging Reductive Access Frameworks
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Test your tracking of multi-dimensional design needs before executing your space audit.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Based on the Disability Wisdom framework, why is partitioning a student&apos;s access through using a simple, one-dimensional linear line harmful?
                </legend>

                <div className="space-y-2">
                  {[
                    "It interferes with processing parameters inside open-source microcontroller platforms.",
                    "It oversimplifies distinct functional profiles, creating an artificial justification for institutions to gatekeep and deny necessary assistive configurations.",
                    "It causes rapid prototyping tools to drop in commercial market value.",
                    "It forces engineering lab instructors to revert back to post-Apollo theoretical math frameworks."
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
                    type="button"
                    onClick={handleQuizSubmit}
                    disabled={quizSubmitted && selectedAnswer === 1}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-pink transition-colors disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-pink"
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
                      className="text-xs text-zinc-500 hover:text-accent-pink underline"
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

            {/* Section-Specific Citation */}
            <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <p className="text-[10px] text-zinc-400 italic">
                <strong>Source:</strong> Diagnostic gatekeeping and spectrum critique parameters mapped directly from: Disability Wisdom Consulting. (2019). Available at: <a href="https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/" target="_blank" rel="noopener noreferrer" className="text-accent-pink underline">https://www.disabilitywisdom.com/2019/11/22/is-disability-a-spectrum/</a>
              </p>
            </div>
          </section>

          {/* Section 4: The Core Assumption Audit */}
          <section className="space-y-6" aria-labelledby="sec-audit">
            <h2 id="sec-audit" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Document Your Workplace Audit
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
              Use this workspace to document your initial understanding, critique it using the multi-variate disability concepts analyzed above, and write an audited spatial design strategy.
            </p>

            <form onSubmit={handleAuditSubmit} className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900">

              <div className="space-y-2">
                <label htmlFor="baseline-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 1: Baseline Assumption
                </label>
                <textarea
                  id="baseline-input"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder="e.g., I originally assumed that because academic makerspaces lower equipment costs, they inherently flatten out historical design exclusions and ensure uniform accessibility for all student demographics."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-pink"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="revision-input" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Step 2: Revised Assumption
                </label>
                <textarea
                  id="revision-input"
                  rows={3}
                  value={revisedAssumption}
                  onChange={(e) => setRevisedAssumption(e.target.value)}
                  placeholder="e.g., Disability is a complex, multi-dimensional experience rather than a basic scale. True accessibility means building flexible tool layouts that address specific functional needs instead of applying generalized labels."
                  className="w-full rounded-xl border border-zinc-200 p-3 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-pink"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-accent-pink py-3 text-xs font-bold text-white hover:bg-rose-600 transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 disabled:opacity-50"
              >
                {isLoading ? "Generating Critique..." : "Submit Assumption Audit"}
              </button>

              {isLoading && (
                <div className="flex items-center justify-center py-2 gap-2 text-xs font-semibold text-accent-pink" role="status" aria-live="polite">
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
                      By contrasting structural lab architectures with non-linear support dimensions, you are auditing the baseline requirements for inclusive design spaces.
                    </p>
                  </div>

                  {aiFeedback && (
                    <div className="border-t border-green-200 pt-3 dark:border-green-900/50">
                      <h5 className="font-extrabold text-accent-pink uppercase tracking-wider text-[10px] mb-1">🤖 AI Tutor Insight:</h5>
                      <p className="leading-relaxed whitespace-pre-wrap text-zinc-750 dark:text-zinc-300 bg-white/70 p-3 rounded-lg dark:bg-zinc-900/60">{aiFeedback}</p>
                    </div>
                  )}

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => exportToMarkdown("Module 1: Situating Making, Accessibility, and Disability", initialAssumption, revisedAssumption, aiFeedback)}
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
                <strong>Source:</strong> Reflective matrix compiled from systemic learning variables detailed in Martin (2015) <em>J-PEER</em> and diagnostic classification challenges analyzed by Disability Wisdom Consulting (2019) along with systemic models evaluated by Young (2014).
              </p>
            </div>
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