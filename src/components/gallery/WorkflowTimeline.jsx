import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ZoomIn, ImageOff } from "lucide-react";

const WorkflowImageThumbnail = ({ step, onInspect }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${step.stepBadge}: ${step.title}`}
      className="group/thumb relative block w-full aspect-video rounded-xl overflow-hidden border border-cyan-500/25 dark:bg-[#051024] bg-slate-900 text-left focus:outline-none focus:ring-2 focus:ring-[#00F5D4]/70"
    >
      {!hasError ? (
        <>
          <img
            src={step.image}
            alt={`${step.stepBadge} — ${step.title}`}
            loading="lazy"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${step.imagePosition || "object-center"} transition-transform duration-500 ease-out group-hover/thumb:scale-105`}
          />
          {/* Subtle Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#051024]/85 via-[#051024]/20 to-transparent opacity-80 group-hover/thumb:opacity-65 transition-opacity duration-300" />
        </>
      ) : (
        /* Graceful Fallback Placeholder when an image file is missing */
        <div
          className="w-full h-full flex flex-col items-center justify-center p-5 text-center"
          style={{
            backgroundColor: "#051024",
            backgroundImage:
              "linear-gradient(to right, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="p-3 rounded-xl bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 mb-3">
            <ImageOff className="w-6 h-6" />
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300 mb-1">
            Image Asset Pending
          </p>
          <p className="font-mono text-[11px] text-slate-400 break-all max-w-xs">
            /images/anpr/{step.expectedFilename}
          </p>
        </div>
      )}

      {/* Floating Top-Left Step Watermark */}
      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#051024]/80 backdrop-blur-md border border-cyan-500/30 font-mono text-[10px] font-bold tracking-widest text-[#00F5D4]">
        {step.stepNumber} // MEDIA
      </div>

      {/* Floating Click to Inspect / Zoom Badge */}
      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#051024]/80 backdrop-blur-md border border-cyan-400/40 text-cyan-200 group-hover/thumb:border-[#00F5D4] group-hover/thumb:text-[#00F5D4] group-hover/thumb:bg-[#051024]/95 transition-all duration-300 shadow-lg">
        <ZoomIn className="w-3.5 h-3.5 transition-transform duration-300 group-hover/thumb:scale-110" />
        <span className="font-mono text-[11px] font-medium tracking-wide">
          Click to Inspect
        </span>
      </div>
    </button>
  );
};

const WorkflowStepCard = ({ step, onInspect, shouldReduceMotion }) => {
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl p-4 sm:p-6 dark:bg-slate-900/60 bg-white/90 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_34px_rgba(34,211,238,0.18)]"
    >
      {/* Subtle Blueprint Corner Brackets */}
      <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400/40 rounded-tl-2xl group-hover:border-[#00F5D4] transition-colors duration-300" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400/40 rounded-br-2xl group-hover:border-[#00F5D4] transition-colors duration-300" />

      {/* Header Badges: Step Badge + Phase Category Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 font-mono text-xs font-bold tracking-widest dark:text-[#00F5D4] text-cyan-700">
          {step.stepBadge}
        </span>
        <span className="px-2.5 py-1 rounded-full dark:bg-slate-800/80 bg-slate-100 border dark:border-cyan-500/20 border-slate-200 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider dark:text-cyan-300/90 text-slate-600">
          {step.category}
        </span>
      </div>

      {/* Interactive Image Thumbnail */}
      <div className="mb-5">
        <WorkflowImageThumbnail step={step} onInspect={onInspect} />
      </div>

      {/* Title */}
      <h3 className="text-lg sm:text-xl font-bold dark:text-cyan-50 text-slate-900 group-hover:text-cyan-600 dark:group-hover:text-[#00F5D4] transition-colors duration-300 mb-2.5 leading-snug">
        {step.title}
      </h3>

      {/* Concise Story Description */}
      <p className="text-sm sm:text-[15px] dark:text-slate-300 text-slate-600 leading-relaxed mb-5">
        {step.description}
      </p>

      {/* Tech Stack Pills */}
      <div className="flex flex-wrap gap-2 pt-3 border-t dark:border-cyan-500/15 border-slate-200/80">
        {step.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full dark:bg-cyan-950/60 bg-cyan-50 border border-cyan-500/30 dark:text-cyan-300 text-cyan-700 text-xs font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const WorkflowTimeline = ({ steps, onSelectStep }) => {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [reachedStepIndex, setReachedStepIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 68%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(
    shouldReduceMotion ? scrollYProgress : smoothProgress,
    "change",
    (latest) => {
      if (!steps.length) return;
      let highest = 0;
      for (let i = 0; i < steps.length; i++) {
        const threshold = i === 0 ? 0.02 : (i + 0.3) / steps.length;
        if (latest >= threshold) {
          highest = i;
        }
      }
      setReachedStepIndex((prev) => (prev === highest ? prev : highest));
    },
  );

  return (
    <section aria-label="ANPR Project Engineering Workflow" className="relative">
      {/* Section Heading */}
      <div className="text-center mb-12 md:mb-16">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] dark:text-[#00F5D4] text-cyan-600 mb-2">
          // END-TO-END DOCUMENTATION
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold dark:text-white text-slate-900 tracking-tight">
          Engineering Workflow Timeline
        </h2>
        <p className="text-sm dark:text-slate-400 text-slate-500 mt-2">
          Scroll to trace each milestone from dataset curation to live smart-gate
          deployment.
        </p>
      </div>

      {/* Timeline Track Wrapper */}
      <div ref={timelineRef} className="relative pb-8">
        {/* Background Static Track Spine */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[3px] rounded-full dark:bg-cyan-500/15 bg-cyan-500/20"
        />

        {/* Animated Neon Cyan Progress Beam */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: shouldReduceMotion ? scrollYProgress : smoothProgress,
          }}
          className="absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[3px] rounded-full origin-top bg-gradient-to-b from-[#00F5D4] via-cyan-400 to-blue-500 shadow-[0_0_16px_rgba(0,245,212,0.85)]"
        />

        {/* 5 Alternating Documentary Steps */}
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isIlluminated = index <= reachedStepIndex;
            const isCurrentFrontier = index === reachedStepIndex;

            return (
              <div
                key={step.id}
                id={`workflow-${step.id}`}
                className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-20 scroll-mt-28"
              >
                {/* Horizontal Connector Line — Mobile (from left spine node to card) */}
                <div
                  aria-hidden="true"
                  className={`lg:hidden absolute left-10 top-10 w-5 sm:w-7 h-[2px] transition-colors duration-500 ${
                    isIlluminated
                      ? "bg-gradient-to-r from-[#00F5D4] to-cyan-400/30 shadow-[0_0_8px_rgba(0,245,212,0.7)]"
                      : "bg-cyan-500/20"
                  }`}
                />

                {/* Horizontal Connector Line — Desktop (from center node to active side card) */}
                <div
                  aria-hidden="true"
                  className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] w-6 transition-all duration-500 ${
                    isLeft
                      ? "right-1/2 mr-6 bg-gradient-to-l"
                      : "left-1/2 ml-6 bg-gradient-to-r"
                  } ${
                    isIlluminated
                      ? "from-[#00F5D4] to-cyan-400/30 shadow-[0_0_10px_rgba(0,245,212,0.7)]"
                      : "from-cyan-500/25 to-transparent"
                  }`}
                />

                {/* Circular Glowing Step Node (01..05) */}
                <div className="absolute left-5 top-10 lg:left-1/2 lg:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative flex items-center justify-center">
                    {/* Soft Pulse Glow on Active Frontier Node */}
                    {isCurrentFrontier && !shouldReduceMotion && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-2 rounded-full bg-[#00F5D4]/25 animate-ping"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectStep(index)}
                      title={`Inspect ${step.stepBadge}: ${step.title}`}
                      className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full font-mono text-xs sm:text-sm font-bold flex items-center justify-center border-2 transition-all duration-500 cursor-pointer ${
                        isIlluminated
                          ? "dark:bg-[#07162E] bg-slate-900 border-[#00F5D4] text-[#00F5D4] shadow-[0_0_22px_rgba(0,245,212,0.65)] scale-105"
                          : "dark:bg-[#051024] bg-white border-cyan-500/30 dark:text-slate-400 text-slate-500"
                      }`}
                    >
                      {step.stepNumber}
                    </button>
                  </div>
                </div>

                {/* Left Column (Desktop odd steps 01, 03, 05; Mobile all steps) */}
                <div
                  className={`relative z-10 pl-14 sm:pl-16 lg:pl-0 ${
                    isLeft ? "lg:col-start-1" : "lg:col-start-2"
                  }`}
                >
                  <WorkflowStepCard
                    step={step}
                    onInspect={() => onSelectStep(index)}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>

                {/* Opposite Spacer Column on Desktop for Clean Zig-Zag Balance */}
                <div
                  className={`hidden lg:flex flex-col justify-center ${
                    isLeft
                      ? "lg:col-start-2 lg:row-start-1 items-start pl-6"
                      : "lg:col-start-1 lg:row-start-1 items-end pr-6 text-right"
                  }`}
                >
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: isLeft ? 16 : -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="max-w-xs space-y-2 select-none"
                  >
                    <span className="font-mono text-5xl xl:text-6xl font-black tracking-tighter dark:text-cyan-400/15 text-cyan-600/15 block leading-none">
                      {step.stepNumber}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] dark:text-cyan-400/70 text-cyan-700/80 block">
                      {step.category}
                    </span>
                    <p className="text-xs font-mono dark:text-slate-400/80 text-slate-500">
                      {step.tags.slice(0, 3).join(" · ")}
                    </p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkflowTimeline;
