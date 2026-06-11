"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { generateFeedback, exportToMarkdown } from "../../utils/gemini";

/* ─── Types & Constants ─────────────────────────────────────────────────── */

type SourceCategory = "empirical" | "testimony" | "technical";

interface LifecycleStep {
  id: string;
  label: string;
  shortDesc: string;
  detail: string;
}

interface DiagnosticOption {
  id: string;
  label: string;
  feedback: string;
  isBest: boolean;
}

interface TradeOffOption {
  id: number;
  label: string;
  feedback: string;
  isBest: boolean;
}

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  checked: boolean;
}

interface Stakeholder {
  id: string;
  name: string;
  role: string;
  concern: string;
}

const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    id: "fabrication",
    label: "Fabrication",
    shortDesc: "Print, assemble, celebrate",
    detail:
      "Makers complete a prototype and document it online. Success is measured by whether the device was built—not whether it will survive daily use.",
  },
  {
    id: "fitting",
    label: "Fitting",
    shortDesc: "Sizing, alignment, comfort",
    detail:
      "Without occupational therapy input, straps dig in, pivot points misalign, and skin contact zones go unmapped. Poor fit seeds abandonment before week one ends.",
  },
  {
    id: "first-use",
    label: "First Use",
    shortDesc: "Solo trial at home",
    detail:
      "The child tests the device privately. Heat buildup, weight, and awkward grip surfaces surface quickly—but caregivers may dismiss complaints as adjustment period.",
  },
  {
    id: "social-use",
    label: "Social Use",
    shortDesc: "School, peers, visibility",
    detail:
      "Failure accelerates in public. Bright plastic, mechanical sounds, and media attention can make the device a spectacle. Peer stigma often outweighs functional benefit.",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    shortDesc: "Breakage, wear, repair",
    detail:
      "Layer-line fractures, stripped screws, and lost pins appear after playground use. If no local repair pathway exists, the device sits in a drawer awaiting a volunteer reprint.",
  },
  {
    id: "abandonment",
    label: "Abandonment",
    shortDesc: "Drawer, shelf, forgotten",
    detail:
      "The device is set aside—not because the need vanished, but because cumulative fit, social, and maintenance failures exceeded the child's tolerance for discomfort and embarrassment.",
  },
];

const DIAGNOSTIC_OPTIONS: DiagnosticOption[] = [
  {
    id: "skin",
    label: "Skin irritation from rigid PLA contact surfaces",
    feedback:
      "Skin irritation is a real and documented failure mode—Buehler et al. note heat and sweat trapped against skin. However, in this scenario the child wore the device only twice before refusing. The profile points to a social trigger at school, not a gradual dermatological buildup.",
    isBest: false,
  },
  {
    id: "stigma",
    label: "Peer embarrassment and stigma in the cafeteria",
    feedback:
      "Correct. The child used the device successfully at home but abandoned it after one visible lunch period. Classmates called it a \"robot hand\" and asked to film it. Social acceptability—not fabrication quality—became the decisive failure point. Assistive tech must be evaluated in the environments where identity is performed.",
    isBest: true,
  },
  {
    id: "broken",
    label: "Broken finger joint during playground use",
    feedback:
      "Material fragility is a known weakness of DIY prints, but this device had not yet been taken to recess. No structural break occurred. Durability matters—but timing matters more. You are diagnosing why abandonment happened now, not what might happen later.",
    isBest: false,
  },
  {
    id: "repair",
    label: "Lack of repair access when a strap snapped",
    feedback:
      "Repair infrastructure is critical for long-term sustainability, yet no strap failure occurred in this timeline. The abandonment happened within 48 hours of a social exposure event. Maintenance chains matter—but they are not the proximate cause here.",
    isBest: false,
  },
];

const TRADE_OFF_OPTIONS: TradeOffOption[] = [
  {
    id: 0,
    label:
      "Reprint the open-source e-NABLE model in glow-in-the-dark PLA for maximum visual impact at the school showcase",
    feedback:
      "Visual spectacle prioritizes maker recognition over user dignity. Glow plastic increases social visibility without improving fit, repairability, or user control. Showcase-ready is not life-ready.",
    isBest: false,
  },
  {
    id: 1,
    label:
      "Commission a $12,000 clinical myoelectric prosthetic with insurance coverage and no user-adjustable components",
    feedback:
      "Clinical-grade devices offer durability but sacrifice user control and iterative co-design. High cost also creates abandonment risk if insurance lapses. Expensive does not automatically mean appropriate.",
    isBest: false,
  },
  {
    id: 2,
    label:
      "Co-design a modular forearm cuff with OT-fitted padding, standardized replacement joints, and a low-profile color matched to the child's hoodie",
    feedback:
      "Strong choice. This option balances durability (modular joints), cost (print-on-demand replacements), fit (OT involvement), and user control (co-designed aesthetics that reduce cafeteria stigma). Accessible design means navigating constraints—not picking one variable to optimize.",
    isBest: true,
  },
  {
    id: 3,
    label:
      "Ship a single-size, one-material print kit to the family with a PDF assembly guide and no follow-up appointments",
    feedback:
      "Lowest maker effort, highest abandonment risk. No fitting, no social input, no repair relationship. This mirrors the exact failure pattern Buehler critiques: easy to make, hard to use.",
    isBest: false,
  },
];

const PERSONA = {
  name: "Jordan M.",
  age: "9 years old",
  dailyRoutine:
    "Morning bus at 7:40, cafeteria lunch at 11:30, recess 12:15, after-school robotics club Tuesdays",
  schoolContext:
    "Suburban public school, 4th grade, 22 students per class, active social media culture among peers",
  caregiverAccess:
    "Single parent works 9–5; grandmother provides after-school care; OT visits monthly at regional clinic",
  repairAccess:
    "No makerspace within 30 miles; school has one tech-ed teacher with a consumer-grade FDM printer",
  comfortConcerns:
    "Sensitive skin at wrist contact point; prefers soft fabrics; dislikes bulky or noisy mechanisms",
  socialConcerns:
    "Wants to blend in, not be filmed; already declined one \"inspiring\" local news segment",
};

const STAKEHOLDERS: Stakeholder[] = [
  {
    id: "child",
    name: "Child",
    role: "End user & co-designer",
    concern: "Comfort, peer acceptance, autonomy over when to wear the device",
  },
  {
    id: "parent",
    name: "Parent",
    role: "Caregiver & advocate",
    concern: "Cost over time, scheduling OT visits, emotional labor of device advocacy",
  },
  {
    id: "ot",
    name: "Occupational Therapist",
    role: "Clinical fit expert",
    concern: "Anatomical alignment, skin integrity, functional goals tied to daily tasks",
  },
  {
    id: "maker",
    name: "Maker",
    role: "Fabricator & volunteer engineer",
    concern: "Prototype completion, portfolio visibility, technical novelty",
  },
  {
    id: "teacher",
    name: "Teacher",
    role: "Classroom gatekeeper",
    concern: "Classroom logistics, safety, minimizing disruption during instruction",
  },
  {
    id: "funder",
    name: "Funder",
    role: "Grant agency or donor",
    concern: "Demonstrable impact metrics, photo-ready outcomes, cost per device",
  },
];

const INITIAL_CHECKLIST: Omit<ChecklistItem, "checked">[] = [
  { id: "fit", label: "Fit", description: "OT-validated sizing with room for growth" },
  { id: "comfort", label: "Comfort", description: "Breathable materials, no pressure hotspots" },
  { id: "repairability", label: "Repairability", description: "Replaceable parts and local fix pathway" },
  { id: "user-control", label: "User control", description: "Child decides when, where, and how to wear" },
  { id: "clinical-input", label: "Clinical input", description: "OT or PT in the design loop" },
  { id: "social-acceptability", label: "Social acceptability", description: "Low-profile aesthetics for school contexts" },
  { id: "cost-over-time", label: "Cost over time", description: "Sustainable beyond initial print" },
  { id: "abandonment-risk", label: "Abandonment risk", description: "Honest assessment of drawer-shelf probability" },
];

const SOURCE_TABS: { id: SourceCategory; label: string; badge: string }[] = [
  { id: "empirical", label: "Empirical Study", badge: "Peer-Reviewed" },
  { id: "testimony", label: "User Testimony / Video", badge: "Lived Experience" },
  { id: "technical", label: "Technical Repair or Fabrication", badge: "Maker Practice" },
];

/* ─── Sub-Components ──────────────────────────────────────────────────────── */

function PersonaCard() {
  const fields = [
    { key: "Age", value: PERSONA.age },
    { key: "Daily Routine", value: PERSONA.dailyRoutine },
    { key: "School Context", value: PERSONA.schoolContext },
    { key: "Caregiver Access", value: PERSONA.caregiverAccess },
    { key: "Repair Access", value: PERSONA.repairAccess },
    { key: "Comfort Concerns", value: PERSONA.comfortConcerns },
    { key: "Social Concerns", value: PERSONA.socialConcerns },
  ];

  return (
    <div className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-white to-cyan-50/30 p-6 shadow-sm dark:border-cyan-950/30 dark:from-zinc-900 dark:to-cyan-950/10">
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-xl font-black text-accent-cyan dark:bg-cyan-950/40"
          aria-hidden="true"
        >
          JM
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent-cyan">
            Design Persona
          </p>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{PERSONA.name}</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Congenital below-elbow limb difference · Needs a functional assistive grip for school tasks
          </p>
        </div>
      </div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {fields.map(({ key, value }) => (
          <div
            key={key}
            className="rounded-xl border border-zinc-100 bg-white/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{key}</dt>
            <dd className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function StakeholderMap() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
        role="list"
        aria-label="Stakeholder map"
      >
        {STAKEHOLDERS.map((s) => (
          <div
            key={s.id}
            role="listitem"
            className={`rounded-xl border p-4 text-center transition-all ${
              s.id === "child"
                ? "border-accent-cyan bg-cyan-50/60 ring-2 ring-accent-cyan/30 dark:bg-cyan-950/20"
                : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            }`}
          >
            <div
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${
                s.id === "child"
                  ? "bg-accent-cyan text-white"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
              aria-hidden="true"
            >
              {s.name.charAt(0)}
            </div>
            <h4 className="mt-2 text-xs font-bold text-zinc-900 dark:text-white">{s.name}</h4>
            <p className="mt-0.5 text-[10px] font-semibold text-accent-cyan">{s.role}</p>
            <p className="mt-2 text-[10px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {s.concern}
            </p>
          </div>
        ))}
      </div>
      <aside className="rounded-2xl border-2 border-dashed border-nu-purple/40 bg-purple-50/40 p-5 dark:border-purple-800/50 dark:bg-purple-950/15">
        <p className="text-[10px] font-bold uppercase tracking-widest text-nu-purple">
          Reflection Prompt
        </p>
        <p className="mt-3 text-sm font-bold leading-snug text-zinc-900 dark:text-white">
          Whose definition of success is currently dominating?
        </p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Trace whose priorities shaped the last device Jordan received. Was it the maker&apos;s
          showcase moment, the funder&apos;s impact photo, or Jordan&apos;s Tuesday cafeteria experience?
        </p>
      </aside>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────────────────────── */

export default function OpportunitiesChallenges() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Source tabs
  const [activeSource, setActiveSource] = useState<SourceCategory>("empirical");

  // Failure lifecycle
  const [activeLifecycleStep, setActiveLifecycleStep] = useState<string | null>(null);

  // Diagnostic simulation
  const [diagnosticChoice, setDiagnosticChoice] = useState<string | null>(null);
  const [diagnosticSubmitted, setDiagnosticSubmitted] = useState(false);

  // Trade-off quiz
  const [tradeOffAnswer, setTradeOffAnswer] = useState<number | null>(null);
  const [tradeOffSubmitted, setTradeOffSubmitted] = useState(false);
  const [tradeOffFeedback, setTradeOffFeedback] = useState("");

  // Audit form
  const [initialAssumption, setInitialAssumption] = useState("");
  const [hiddenFailurePoint, setHiddenFailurePoint] = useState("");
  const [redesignPrinciple, setRedesignPrinciple] = useState("");
  const [isAudited, setIsAudited] = useState(false);

  // AI State
  const [aiFeedback, setAiFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  // Checklist
  const [checklist, setChecklist] = useState<ChecklistItem[]>(
    INITIAL_CHECKLIST.map((item) => ({ ...item, checked: false }))
  );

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

  const checklistProgress = Math.round(
    (checklist.filter((i) => i.checked).length / checklist.length) * 100
  );
  const checklistComplete = checklistProgress === 100;

  const toggleChecklistItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleDiagnosticSubmit = () => {
    if (!diagnosticChoice) return;
    setDiagnosticSubmitted(true);
  };

  const handleTradeOffSubmit = () => {
    if (tradeOffAnswer === null) {
      setTradeOffFeedback("Please select an option before submitting.");
      return;
    }
    setTradeOffSubmitted(true);
    const option = TRADE_OFF_OPTIONS.find((o) => o.id === tradeOffAnswer);
    setTradeOffFeedback(option?.feedback ?? "");
  };

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!initialAssumption || !hiddenFailurePoint || !redesignPrinciple) {
      alert("Please complete all three reflection fields before submitting your audit.");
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
        `Hidden Failure Point:\n${hiddenFailurePoint}\n\nRedesign Principle:\n${redesignPrinciple}`,
        context
      );
      setAiFeedback(feedback);
    } catch (err: any) {
      setApiError(err?.message || "Failed to generate AI feedback.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetAudit = () => {
    setInitialAssumption("");
    setHiddenFailurePoint("");
    setRedesignPrinciple("");
    setAiFeedback("");
    setApiError("");
    setIsAudited(false);
  };

  const selectedDiagnostic = DIAGNOSTIC_OPTIONS.find((o) => o.id === diagnosticChoice);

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
              <Link href="/" className="hover:text-nu-purple">
                Home
              </Link>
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
              Module 02 • Assistive Tech &amp; Making
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            Assistive Tech, Accessibility, and Making
          </h1>
          <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
            Unpacking the hype around 3D-printed prosthetics, why custom assistive tools fail in daily
            life, and how to co-design with users instead of designing &quot;for&quot; them.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {/* ── 0. Design Reality Check ─────────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-reality-check">
            <h2 id="sec-reality-check" className="text-2xl font-bold text-zinc-950 dark:text-white">
              0. Design Reality Check
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Before evaluating any assistive device, interrogate the gap between fabrication success
              and lived usability.
            </p>

            <blockquote className="rounded-2xl border-l-4 border-accent-cyan bg-cyan-50/50 px-6 py-5 text-lg font-semibold italic leading-snug text-zinc-800 dark:bg-cyan-950/15 dark:text-zinc-200">
              &ldquo;A tool can be cheap, impressive, and still unusable.&rdquo;
            </blockquote>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  term: "Abandonment",
                  def: "When a user stops wearing or using a device—not because the need disappeared, but because fit, comfort, social cost, or maintenance burden exceeded its benefit.",
                },
                {
                  term: "Fit",
                  def: "Anatomical alignment validated through clinical expertise and user feedback. Fit is not a one-time measurement; bodies grow, swell, and change.",
                },
                {
                  term: "Durability & Repair",
                  def: "Whether a device survives daily stress and can be fixed locally. A device that cannot be repaired is a device with a built-in expiration date.",
                },
                {
                  term: "User Dignity",
                  def: "The right to use—or refuse—a device without becoming a spectacle, inspiration narrative, or proof-of-concept for someone else's portfolio.",
                },
              ].map(({ term, def }) => (
                <div
                  key={term}
                  className="rounded-xl border border-zinc-200/60 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <h3 className="text-sm font-bold text-accent-cyan">{term}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {def}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 1. Three Source Categories ──────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-sources">
            <h2 id="sec-sources" className="text-2xl font-bold text-zinc-950 dark:text-white">
              1. Evidence Base: Three Source Categories
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              This module draws on empirical research, lived-experience testimony, and maker fabrication
              practice. Select a category to explore.
            </p>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Source categories"
            >
              {SOURCE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeSource === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveSource(tab.id)}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 ${
                    activeSource === tab.id
                      ? "bg-accent-cyan text-white shadow-md"
                      : "border border-zinc-200 bg-white text-zinc-600 hover:border-accent-cyan dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Empirical */}
            <div
              role="tabpanel"
              id="panel-empirical"
              aria-labelledby="tab-empirical"
              hidden={activeSource !== "empirical"}
              className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-purple-950/20 dark:bg-zinc-900"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="rounded bg-cyan-50 px-2 py-0.5 text-xs font-extrabold uppercase text-accent-cyan dark:bg-cyan-950/20">
                  {SOURCE_TABS[0].badge}
                </span>
                <span className="text-[10px] text-zinc-400">Buehler et al. (2015) · CHI</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                &ldquo;Sharing is Caring: Assistive Technology Designs on Thingiverse&rdquo;
              </h3>
              <blockquote className="mt-2 border-l-2 border-accent-cyan py-0.5 pl-2 text-xs italic text-zinc-500 dark:text-zinc-400">
                &ldquo;DIY assistive technology often suffers from rapid physical wear, lack of expert
                sizing, and poor fit, causing high abandonment rates.&rdquo;
              </blockquote>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Buehler&apos;s team reviewed open-source assistive designs and found a systemic gap
                between fabrication ease and clinical usability. Engineering files downloaded online rarely
                replace customized orthotic fitting.
              </p>
              <p className="mt-3 border-t border-zinc-200 pt-2 text-[10px] italic text-zinc-400 dark:border-zinc-700">
                <strong>Source:</strong> Buehler, E., Branham, S., Ali, A., Chang, J. J., &amp; Hofmann,
                M. K. (2015). Sharing is caring: Assistive technology designs on Thingiverse.{" "}
                <em>Proceedings of the 33rd Annual ACM Conference on Human Factors in Computing
                Systems (CHI &apos;15)</em>.
              </p>
            </div>

            {/* Testimony */}
            <div
              role="tabpanel"
              id="panel-testimony"
              aria-labelledby="tab-testimony"
              hidden={activeSource !== "testimony"}
              className="space-y-4"
            >
              <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-purple-950/20 dark:bg-zinc-900">
                <div className="flex items-center gap-2 mb-3">
                  <span className="rounded bg-purple-50 px-2 py-0.5 text-xs font-extrabold uppercase text-nu-purple dark:bg-purple-950/20">
                    {SOURCE_TABS[1].badge}
                  </span>
                  <span className="text-[10px] text-zinc-400">Hurst &amp; Tobias (2011)</span>
                </div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  &ldquo;Empowering Users with DIY AT&rdquo;
                </h3>
                <blockquote className="mt-2 border-l-2 border-nu-purple py-0.5 pl-2 text-xs italic text-zinc-500 dark:text-zinc-400">
                  &ldquo;The value of DIY is not in mass production, but in the highly customized
                  iterative loop involving the user as a primary designer.&rdquo;
                </blockquote>
                <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Hurst argues that makerspaces offer unique benefits when therapists and disabled
                  end-users design devices side-by-side—not when volunteers fabricate in isolation.
                </p>
              </div>
              <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-black aspect-video dark:border-zinc-800">
                <iframe
                  className="absolute top-0 left-0 h-full w-full"
                  src="https://www.youtube.com/embed/smuPbBX0ljw"
                  title="User testimony: accessibility in collaborative making frameworks"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-[10px] italic text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900">
                <strong>Media:</strong> Supplementary panel on design and accessibility in collaborative
                frameworks.{" "}
                <a
                  href="https://www.youtube.com/watch?v=smuPbBX0ljw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-cyan underline"
                >
                  Watch on YouTube
                </a>
              </p>
            </div>

            {/* Technical */}
            <div
              role="tabpanel"
              id="panel-technical"
              aria-labelledby="tab-technical"
              hidden={activeSource !== "technical"}
              className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-purple-950/20 dark:bg-zinc-900"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-extrabold uppercase text-accent-amber dark:bg-amber-950/20">
                  {SOURCE_TABS[2].badge}
                </span>
                <span className="text-[10px] text-zinc-400">e-NABLE Community · Repair Protocol</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Fabrication &amp; Maintenance Reality
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Open prosthetic communities document recurring failure modes: finger pins that shear
                under lateral force, Velcro straps that lose tension after two weeks, and TPU liners
                that delaminate from PLA shells. Replacement parts require access to a calibrated
                printer, correct filament, and someone who understands layer orientation for load-bearing
                joints.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-2">
                  <span className="font-bold text-accent-cyan">→</span>
                  Standard FDM layer adhesion fails under torsional playground stress
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-accent-cyan">→</span>
                  One-size gauntlet files ignore growth spurts and seasonal swelling
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-accent-cyan">→</span>
                  Volunteer maker pipelines lack SLA for repair turnaround
                </li>
              </ul>
              <p className="mt-4 border-t border-zinc-200 pt-2 text-[10px] italic text-zinc-400 dark:border-zinc-700">
                <strong>Source:</strong> Community repair logs and fabrication guides from open
                prosthetics networks. Cross-referenced with Buehler et al. durability findings.
              </p>
            </div>
          </section>

          {/* ── 2. Failure Lifecycle Model ──────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-lifecycle">
            <h2 id="sec-lifecycle" className="text-2xl font-bold text-zinc-950 dark:text-white">
              2. Failure Lifecycle Model
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Failure happens over time and in social environments—not only during prototyping. Click
              each stage to reveal how abandonment accumulates.
            </p>

            <div className="relative">
              <div
                className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-gradient-to-r from-accent-cyan via-nu-purple to-zinc-300 md:block dark:to-zinc-700"
                aria-hidden="true"
              />
              <ol
                className="grid grid-cols-2 gap-3 md:grid-cols-6"
                aria-label="Assistive device failure lifecycle"
              >
                {LIFECYCLE_STEPS.map((step, index) => (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveLifecycleStep(
                          activeLifecycleStep === step.id ? null : step.id
                        )
                      }
                      aria-expanded={activeLifecycleStep === step.id}
                      aria-controls={`lifecycle-detail-${step.id}`}
                      className={`relative w-full rounded-xl border p-3 text-left transition-all focus-visible:outline focus-visible:outline-3 focus-visible:outline-amber-400 ${
                        activeLifecycleStep === step.id
                          ? "border-accent-cyan bg-cyan-50/60 shadow-md dark:bg-cyan-950/25"
                          : "border-zinc-150 bg-white hover:border-accent-cyan/50 dark:border-zinc-800 dark:bg-zinc-900"
                      }`}
                    >
                      <span className="text-[10px] font-bold text-zinc-400">Stage {index + 1}</span>
                      <p className="mt-1 text-xs font-bold text-zinc-900 dark:text-white">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                        {step.shortDesc}
                      </p>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {activeLifecycleStep && (
              <div
                id={`lifecycle-detail-${activeLifecycleStep}`}
                className="rounded-xl border border-cyan-100 bg-cyan-50/40 p-4 text-xs leading-relaxed text-zinc-700 transition-all dark:border-cyan-900/40 dark:bg-cyan-950/10 dark:text-zinc-300"
                role="region"
                aria-live="polite"
              >
                <strong className="text-accent-cyan">
                  {LIFECYCLE_STEPS.find((s) => s.id === activeLifecycleStep)?.label}:{" "}
                </strong>
                {LIFECYCLE_STEPS.find((s) => s.id === activeLifecycleStep)?.detail}
              </div>
            )}

            <p className="rounded-xl bg-zinc-50 p-4 text-xs italic text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              Failure is cumulative. A device can pass fabrication review and still fail at the cafeteria
              table. Design audits must trace the full lifecycle—not just the maker bench.
            </p>
          </section>

          {/* ── 3. Persona Profile ──────────────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-persona">
            <h2 id="sec-persona" className="text-2xl font-bold text-zinc-950 dark:text-white">
              3. Persona Profile: Grounding the Design Problem
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Every abandonment story is attached to a specific person in a specific context. Meet
              Jordan—the user your design decisions will actually affect.
            </p>
            <PersonaCard />
          </section>

          {/* ── 4. Diagnostic Case Simulation ───────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-diagnostic">
            <h2 id="sec-diagnostic" className="text-2xl font-bold text-zinc-950 dark:text-white">
              4. Diagnostic Case Simulation
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              A volunteer maker group delivered a 3D-printed mechanical hand to Jordan. It worked during
              a home trial. Two days later, Jordan refused to wear it. Identify the most likely cause
              of abandonment.
            </p>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Child / User Profile
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                <strong>Jordan M., age 9.</strong> Congenital below-elbow limb difference. Received a
                bright red 3D-printed hand from a university maker event covered by local news. Wore it
                successfully during a Saturday home trial. On Monday, wore it to cafeteria lunch. By
                Tuesday morning, refused to put it on. Told grandmother: &ldquo;Everyone was staring and
                calling it my robot hand.&rdquo; Device has no structural damage. Straps are intact. No
                skin marks observed.
              </p>
            </div>

            <fieldset className="space-y-3">
              <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                What is the most likely cause of abandonment?
              </legend>
              {DIAGNOSTIC_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                    diagnosticChoice === option.id
                      ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                      : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="diagnostic"
                    value={option.id}
                    checked={diagnosticChoice === option.id}
                    onChange={() => {
                      setDiagnosticChoice(option.id);
                      setDiagnosticSubmitted(false);
                    }}
                    disabled={diagnosticSubmitted && option.isBest}
                    className="mt-1 accent-accent-cyan"
                  />
                  <span className="text-xs text-zinc-700 dark:text-zinc-300">{option.label}</span>
                </label>
              ))}
            </fieldset>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleDiagnosticSubmit}
                disabled={!diagnosticChoice || (diagnosticSubmitted && selectedDiagnostic?.isBest)}
                className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-cyan disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-cyan"
              >
                Submit Diagnosis
              </button>
              {diagnosticSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setDiagnosticChoice(null);
                    setDiagnosticSubmitted(false);
                  }}
                  className="text-xs text-zinc-500 underline hover:text-accent-cyan"
                >
                  Reset
                </button>
              )}
            </div>

            {diagnosticSubmitted && selectedDiagnostic && (
              <p
                className={`rounded-lg p-3 text-xs font-medium leading-relaxed ${
                  selectedDiagnostic.isBest
                    ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                }`}
                role="alert"
              >
                {selectedDiagnostic.feedback}
              </p>
            )}
          </section>

          {/* ── 5. Stakeholder Map ──────────────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-stakeholders">
            <h2 id="sec-stakeholders" className="text-2xl font-bold text-zinc-950 dark:text-white">
              5. Stakeholder Map
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Assistive devices sit at the intersection of multiple actors—each with different success
              metrics. The child&apos;s node is highlighted because their experience should anchor every
              design decision.
            </p>
            <StakeholderMap />
          </section>

          {/* ── 6. Trade-Off Reasoning Quiz ─────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-tradeoff">
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/20 p-8 dark:border-cyan-950/20 dark:bg-cyan-950/5">
              <h2 id="sec-tradeoff" className="text-xl font-bold text-zinc-950 dark:text-white">
                6. Trade-Off Reasoning Quiz
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Accessible design requires navigating real-world constraints—not optimizing a single
                variable.
              </p>

              <fieldset className="mt-6 space-y-4">
                <legend className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Which solution best balances durability, cost, fit, and user control for Jordan?
                </legend>
                <div className="space-y-2">
                  {TRADE_OFF_OPTIONS.map((option) => (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                        tradeOffAnswer === option.id
                          ? "border-accent-cyan bg-cyan-50/50 dark:bg-cyan-950/20"
                          : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="tradeoff"
                        value={option.id}
                        checked={tradeOffAnswer === option.id}
                        onChange={() => setTradeOffAnswer(option.id)}
                        disabled={tradeOffSubmitted && option.isBest}
                        className="mt-1 accent-accent-cyan"
                      />
                      <span className="text-xs text-zinc-700 dark:text-zinc-300">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleTradeOffSubmit}
                    disabled={tradeOffSubmitted && tradeOffAnswer === 2}
                    className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-cyan disabled:opacity-50 dark:bg-purple-900 dark:hover:bg-accent-cyan"
                  >
                    Submit Answer
                  </button>
                  {tradeOffSubmitted && (
                    <button
                      type="button"
                      onClick={() => {
                        setTradeOffAnswer(null);
                        setTradeOffSubmitted(false);
                        setTradeOffFeedback("");
                      }}
                      className="text-xs text-zinc-500 underline hover:text-accent-cyan"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {tradeOffFeedback && (
                  <p
                    className={`mt-4 rounded-lg p-3 text-xs font-medium leading-relaxed ${
                      tradeOffAnswer === 2
                        ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                    }`}
                    role="alert"
                  >
                    {tradeOffFeedback}
                  </p>
                )}
              </fieldset>
            </div>
          </section>

          {/* ── 7. Ethics of Prototype Spectacle ────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-ethics">
            <h2 id="sec-ethics" className="text-2xl font-bold text-zinc-950 dark:text-white">
              7. Ethics of Prototype Spectacle
            </h2>

            <div
              className="rounded-2xl border-2 border-amber-300/60 bg-gradient-to-br from-amber-50 to-orange-50/50 p-6 dark:border-amber-800/40 dark:from-amber-950/20 dark:to-orange-950/10"
              role="alert"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl" aria-hidden="true">
                  ⚠️
                </span>
                <div className="space-y-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <p className="text-sm font-bold text-amber-800 dark:text-amber-400">
                    When the prototype becomes the product—and the user becomes the prop
                  </p>
                  <p>
                    Maker communities and media outlets frequently celebrate the <em>moment of
                    delivery</em>: a child receives a 3D-printed hand, cameras roll, and headlines
                    declare innovation. The maker gains praise, portfolio content, or grant renewal. The
                    funder receives impact metrics. But the disabled user is positioned as a spectacle—a
                    grateful recipient of charity engineering rather than a co-designer with veto power.
                  </p>
                  <p>
                    When the device is abandoned days later—because it was hot, loud, poorly fitted, or
                    socially stigmatizing—the spectacle has already served its purpose. The news cycle
                    moved on. The maker&apos;s reputation is intact. Only the child is left explaining
                    why the &ldquo;amazing free hand&rdquo; sits in a drawer.
                  </p>
                  <p className="font-semibold text-amber-900 dark:text-amber-300">
                    Moral question: If success is measured at the handoff ceremony rather than at month
                    six of daily use, who benefits—and who bears the cost of failure?
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── 8. Sustainable Assistive Tech Checklist ─────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-checklist">
            <h2 id="sec-checklist" className="text-2xl font-bold text-zinc-950 dark:text-white">
              8. Sustainable Assistive Tech Checklist
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Before declaring a device &ldquo;done,&rdquo; audit it against every sustainability
              dimension. Check each item as you evaluate Jordan&apos;s proposed redesign.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400">
                <span>Progress</span>
                <span aria-live="polite">
                  {checklist.filter((i) => i.checked).length} / {checklist.length} ({checklistProgress}
                  %)
                </span>
              </div>
              <div
                className="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
                role="progressbar"
                aria-valuenow={checklistProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Checklist completion progress"
              >
                <div
                  className="h-full rounded-full bg-accent-cyan transition-all duration-500"
                  style={{ width: `${checklistProgress}%` }}
                />
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <li key={item.id}>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                      item.checked
                        ? "border-accent-cyan bg-cyan-50/40 dark:bg-cyan-950/15"
                        : "border-zinc-150 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleChecklistItem(item.id)}
                      className="mt-0.5 h-4 w-4 accent-accent-cyan"
                      aria-describedby={`desc-${item.id}`}
                    />
                    <span>
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">
                        {item.label}
                      </span>
                      <span
                        id={`desc-${item.id}`}
                        className="mt-0.5 block text-[10px] text-zinc-500 dark:text-zinc-400"
                      >
                        {item.description}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>

            {checklistComplete && (
              <p
                className="rounded-xl bg-green-50 p-4 text-xs font-semibold text-green-700 dark:bg-green-950/20 dark:text-green-400"
                role="status"
              >
                Checklist complete. You have audited all eight sustainability dimensions. A device that
                passes every item is far less likely to end up in Jordan&apos;s drawer.
              </p>
            )}
          </section>

          {/* ── 9. Expanded Assumption Audit ────────────────────────────── */}
          <section className="space-y-6" aria-labelledby="sec-audit">
            <h2 id="sec-audit" className="text-2xl font-bold text-zinc-950 dark:text-white">
              9. Audit Your Assumptions
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Document your initial beliefs, identify the hidden failure point most designers miss, and
              articulate a redesign principle grounded in Jordan&apos;s lived reality.
            </p>

            <form
              onSubmit={handleAuditSubmit}
              className="space-y-6 rounded-2xl border border-zinc-100 bg-white p-6 shadow-md dark:border-purple-950/25 dark:bg-zinc-900"
            >
              <div className="space-y-2">
                <label
                  htmlFor="initial-assumption"
                  className="block text-xs font-bold text-zinc-700 dark:text-zinc-300"
                >
                  Initial Assumption
                </label>
                <textarea
                  id="initial-assumption"
                  rows={3}
                  value={initialAssumption}
                  onChange={(e) => setInitialAssumption(e.target.value)}
                  placeholder='e.g., I assumed that because 3D-printed hands cost $10 to make, they are automatically a perfect option for disabled children.'
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-accent-cyan dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="hidden-failure"
                  className="block text-xs font-bold text-zinc-700 dark:text-zinc-300"
                >
                  Hidden Failure Point
                </label>
                <textarea
                  id="hidden-failure"
                  rows={3}
                  value={hiddenFailurePoint}
                  onChange={(e) => setHiddenFailurePoint(e.target.value)}
                  placeholder="What would need to exist around the device for it to actually last?"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-accent-cyan dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="redesign-principle"
                  className="block text-xs font-bold text-zinc-700 dark:text-zinc-300"
                >
                  Redesign Principle
                </label>
                <textarea
                  id="redesign-principle"
                  rows={3}
                  value={redesignPrinciple}
                  onChange={(e) => setRedesignPrinciple(e.target.value)}
                  placeholder="e.g., Assistive technology is relational, not transactional. Devices must involve clinical fittings, repair pathways, and user-led aesthetics."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-accent-cyan dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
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
                <div
                  className="mt-4 rounded-xl border border-green-200 bg-green-50 p-5 text-xs text-green-800 dark:border-green-900/50 dark:bg-green-950/20 dark:text-green-400 space-y-3"
                  role="alert"
                >
                  <div>
                    <h4 className="mb-2 text-sm font-bold">✅ Audit Logged for LRN_SCI 309!</h4>
                    <p className="leading-relaxed">
                      You have moved from a fabrication-centric mindset to a lifecycle-aware co-design
                      model. Your audit captures three layers of critical reflection:
                    </p>
                    <ul className="mt-3 list-disc space-y-1 pl-4">
                      <li>
                        <strong>Initial assumption:</strong> {initialAssumption}
                      </li>
                      <li>
                        <strong>Hidden failure point:</strong> {hiddenFailurePoint}
                      </li>
                      <li>
                        <strong>Redesign principle:</strong> {redesignPrinciple}
                      </li>
                    </ul>
                    <p className="mt-3 leading-relaxed">
                      By acknowledging that &ldquo;easy to make does not mean easy to use,&rdquo; you
                      center Jordan&apos;s cafeteria experience over the maker&apos;s showcase moment.
                    </p>
                  </div>

                  {aiFeedback && (
                    <div className="border-t border-green-200 pt-3 dark:border-green-900/50">
                      <h5 className="font-extrabold text-accent-cyan uppercase tracking-wider text-[10px] mb-1">🤖 AI Tutor Insight:</h5>
                      <p className="leading-relaxed whitespace-pre-wrap text-zinc-750 dark:text-zinc-300 bg-white/70 p-3 rounded-lg dark:bg-zinc-900/60">{aiFeedback}</p>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        exportToMarkdown(
                          "Module 2: Assistive Tech, Accessibility, and Making",
                          initialAssumption,
                          `Hidden Failure Point:\n${hiddenFailurePoint}\n\nRedesign Principle:\n${redesignPrinciple}`,
                          aiFeedback
                        )
                      }
                      className="rounded border border-green-300 bg-white px-3 py-1.5 font-bold text-green-800 hover:bg-green-100 dark:bg-zinc-800 dark:text-green-300"
                    >
                      Export Reflection (.md)
                    </button>
                    <button
                      type="button"
                      onClick={resetAudit}
                      className="px-3 py-1.5 text-green-700 underline hover:text-green-900 dark:text-green-400"
                    >
                      Start New Audit
                    </button>
                  </div>
                </div>
              )}
            </form>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-[10px] italic text-zinc-400">
                <strong>Source:</strong> Reflective framework synthesized from Buehler et al. (2015)
                abandonment findings, Hurst &amp; Tobias (2011) co-design principles, and lifecycle
                analysis from open prosthetics repair communities.
              </p>
            </div>
          </section>

          {/* Module Navigators */}
          <div className="flex items-center justify-between border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <Link
              href="/modules/situating-making"
              className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-nu-purple"
            >
              ← Back to Module 1
            </Link>
            <Link
              href="/modules/innovations"
              className="flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-cyan dark:bg-purple-950"
            >
              Go to Module 3 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
