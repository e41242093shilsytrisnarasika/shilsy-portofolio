import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ImageOff } from "lucide-react";

const ImageLightbox = ({ steps, activeIndex, onClose, onNavigate }) => {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < steps.length;
  const activeStep = isOpen ? steps[activeIndex] : null;

  // Reset fallback error state when switching slides
  useEffect(() => {
    setImageError(false);
  }, [activeIndex]);

  // Keyboard navigation + body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + steps.length) % steps.length);
      } else if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % steps.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, steps.length, onClose, onNavigate]);

  const handlePrev = (e) => {
    e.stopPropagation();
    onNavigate((activeIndex - 1 + steps.length) % steps.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onNavigate((activeIndex + 1) % steps.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeStep && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeStep.stepBadge}: ${activeStep.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-[#020817]/92 backdrop-blur-xl overflow-y-auto"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[94vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#07162E]/95 border border-cyan-500/30 shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden my-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-cyan-500/20 bg-[#051024]/90 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 font-mono text-xs font-bold text-[#00F5D4] tracking-wider">
                  {activeStep.stepBadge} / {String(steps.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300/80 truncate">
                  {activeStep.category}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden md:inline font-mono text-[11px] text-slate-400">
                  ← / → Navigate · ESC Close
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="p-2 rounded-full bg-slate-800/80 hover:bg-red-500/20 border border-white/10 hover:border-red-400/50 text-slate-300 hover:text-red-300 transition-all duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body (Image + Details) */}
            <div className="flex-1 overflow-y-auto">
              {/* Full High-Res Image Viewer — Never Cropped */}
              <div className="relative bg-[#030A18] flex items-center justify-center min-h-[260px] sm:min-h-[380px] p-3 sm:p-6">
                {/* Previous Button */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous workflow step"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#051024]/85 hover:bg-cyan-500/20 border border-cyan-400/35 hover:border-[#00F5D4] text-cyan-200 hover:text-[#00F5D4] shadow-lg backdrop-blur-md transition-all duration-200"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next workflow step"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#051024]/85 hover:bg-cyan-500/20 border border-cyan-400/35 hover:border-[#00F5D4] text-cyan-200 hover:text-[#00F5D4] shadow-lg backdrop-blur-md transition-all duration-200"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="w-full flex items-center justify-center px-8 sm:px-14"
                  >
                    {!imageError ? (
                      <img
                        src={activeStep.image}
                        alt={`${activeStep.stepBadge} — ${activeStep.title}`}
                        onError={() => setImageError(true)}
                        className="object-contain max-h-[75vh] max-w-full w-auto rounded-xl border border-cyan-500/20 shadow-2xl"
                      />
                    ) : (
                      <div
                        className="w-full max-w-2xl aspect-video rounded-xl border border-cyan-500/30 flex flex-col items-center justify-center p-8 text-center"
                        style={{
                          backgroundColor: "#051024",
                          backgroundImage:
                            "linear-gradient(to right, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
                          backgroundSize: "24px 24px",
                        }}
                      >
                        <ImageOff className="w-10 h-10 text-cyan-400 mb-3" />
                        <p className="font-mono text-sm text-cyan-200 mb-1">
                          Image Not Found
                        </p>
                        <p className="font-mono text-xs text-slate-400 break-all">
                          Expected file: /images/anpr/{activeStep.expectedFilename}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Caption, Description & Tags */}
              <div className="px-5 sm:px-8 py-5 sm:py-6 border-t border-cyan-500/20 bg-[#07162E]/95">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                      <span className="font-mono text-[#00F5D4] mr-2">
                        {activeStep.stepNumber}.
                      </span>
                      {activeStep.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {activeStep.description}
                    </p>
                  </div>

                  {/* Step Pagination Pills */}
                  <div className="flex items-center gap-1.5 shrink-0 pt-1">
                    {steps.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onNavigate(idx)}
                        aria-label={`View ${s.stepBadge}`}
                        className={`px-2.5 py-1 rounded-full font-mono text-xs font-bold transition-all duration-200 border ${
                          idx === activeIndex
                            ? "bg-[#00F5D4]/20 border-[#00F5D4] text-[#00F5D4]"
                            : "bg-slate-900/70 border-cyan-500/20 text-slate-400 hover:text-cyan-200 hover:border-cyan-400/50"
                        }`}
                      >
                        {s.stepNumber}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-cyan-500/15">
                  {activeStep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;
