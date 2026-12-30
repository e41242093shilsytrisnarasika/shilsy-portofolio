import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Cpu,
  ShieldCheck,
  Activity,
  ChevronDown,
  Layers,
} from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const AnprOverview = ({ projectMeta, steps }) => {
  const shouldReduceMotion = useReducedMotion();

  const handleJumpToStep = (stepId) => {
    const el = document.getElementById(`workflow-${stepId}`);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <header className="relative mb-16 md:mb-24">
      {/* Hero Header */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-4xl mx-auto mb-10 md:mb-14"
      >
        {/* Top Live Engineering Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full dark:bg-cyan-950/60 bg-cyan-50 border border-cyan-500/30 dark:text-cyan-300 text-cyan-700 font-mono text-[11px] sm:text-xs tracking-widest uppercase mb-5 shadow-[0_0_20px_rgba(34,211,238,0.12)]">
          <span className="relative flex h-2 w-2">
            {!shouldReduceMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
            )}
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F5D4]" />
          </span>
          <span>{projectMeta.badge}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-moderniz tracking-tight leading-tight mb-5">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] via-cyan-400 to-blue-500 drop-shadow-[0_0_22px_rgba(34,211,238,0.3)]">
            {projectMeta.titlePrefix}
          </span>{" "}
          <span className="dark:text-white text-slate-900 inline-block">
            {projectMeta.titleAccent}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg dark:text-slate-300 text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
          <span className="italic">{projectMeta.subtitle}</span>
        </p>
      </motion.div>

      {/* Project Brief Glass Panel — 3-Column Bento Grid */}
      <div className="relative rounded-3xl p-4 sm:p-6 md:p-7 dark:bg-[#07162E]/70 bg-white/80 backdrop-blur-xl border border-cyan-500/25 shadow-[0_0_45px_rgba(6,182,212,0.08)]">
        {/* Top blueprint header strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b dark:border-cyan-500/15 border-slate-200/80">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#00F5D4]" />
            <span className="font-mono text-xs uppercase tracking-widest dark:text-cyan-300 text-cyan-700 font-semibold">
              SYSTEM BRIEF // TRUCKSCAN ANPR & SMART GATE
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] dark:text-slate-400 text-slate-500">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>5 DOCUMENTARY PHASES</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 1: Tujuan Proyek (Objective) */}
          <motion.article
            custom={0}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={cardVariants}
            className="group relative rounded-2xl p-5 sm:p-6 dark:bg-slate-900/60 bg-slate-50/90 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)] flex flex-col"
          >
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-[#00F5D4] group-hover:scale-105 transition-transform duration-300">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest dark:text-cyan-400 text-cyan-600">
                  {projectMeta.objective.enLabel}
                </p>
                <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 leading-tight">
                  {projectMeta.objective.label}
                </h2>
              </div>
            </div>
            <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed flex-1">
              {projectMeta.objective.description}
            </p>
          </motion.article>

          {/* Card 2: Fungsi Utama (Core Functions) */}
          <motion.article
            custom={1}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={cardVariants}
            className="group relative rounded-2xl p-5 sm:p-6 dark:bg-slate-900/60 bg-slate-50/90 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)] flex flex-col"
          >
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/30 text-cyan-300 group-hover:scale-105 transition-transform duration-300">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest dark:text-cyan-400 text-cyan-600">
                  {projectMeta.coreFunctions.enLabel}
                </p>
                <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 leading-tight">
                  {projectMeta.coreFunctions.label}
                </h2>
              </div>
            </div>
            <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed flex-1">
              {projectMeta.coreFunctions.description}
            </p>
          </motion.article>

          {/* Card 3: Arsitektur & Keandalan (System Highlights) */}
          <motion.article
            custom={2}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={cardVariants}
            className="group relative rounded-2xl p-5 sm:p-6 dark:bg-slate-900/60 bg-slate-50/90 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)] flex flex-col"
          >
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#00F5D4]/60 to-transparent" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-[#00F5D4] group-hover:scale-105 transition-transform duration-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest dark:text-cyan-400 text-cyan-600">
                  {projectMeta.systemHighlightsTitle.enLabel}
                </p>
                <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 leading-tight">
                  {projectMeta.systemHighlightsTitle.label}
                </h2>
              </div>
            </div>

            {/* 4 Compact Glowing Metric Pills */}
            <div className="grid grid-cols-1 gap-2.5 flex-1">
              {projectMeta.highlights.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-xl px-3.5 py-2.5 dark:bg-cyan-950/50 bg-white border border-cyan-500/25 hover:border-[#00F5D4]/60 transition-all duration-300 shadow-[0_0_14px_rgba(34,211,238,0.06)] hover:shadow-[0_0_18px_rgba(0,245,212,0.16)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider dark:text-[#00F5D4] text-cyan-700 shrink-0">
                      {metric.label}
                    </span>
                    <span className="font-mono text-xs dark:text-slate-200 text-slate-700 sm:text-right leading-snug">
                      {metric.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </div>

        {/* Quick Phase Jump Strip */}
        {steps && steps.length > 0 && (
          <div className="mt-6 pt-5 border-t dark:border-cyan-500/15 border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-widest dark:text-slate-400 text-slate-500 flex items-center gap-1.5">
              <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
              Jump to phase:
            </span>
            <div className="flex flex-wrap gap-2">
              {steps.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleJumpToStep(step.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-slate-900/80 bg-slate-100 hover:bg-cyan-500/15 border border-cyan-500/25 hover:border-cyan-400/60 transition-all duration-200 font-mono text-xs dark:text-cyan-200 text-slate-700 hover:text-[#00F5D4]"
                >
                  <span className="text-[#00F5D4] font-bold">
                    {step.stepNumber}
                  </span>
                  <span className="hidden md:inline text-[11px] dark:text-slate-300 text-slate-600">
                    {step.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default AnprOverview;
