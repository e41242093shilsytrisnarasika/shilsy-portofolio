import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useNavbar } from "../contexts/NavbarContext";
import { anprProjectMeta, anprWorkflowSteps } from "../data/anprGalleryData";
import AnprOverview from "../components/gallery/AnprOverview";
import WorkflowTimeline from "../components/gallery/WorkflowTimeline";
import ImageLightbox from "../components/gallery/ImageLightbox";

const Gallery = () => {
  const { theme } = useTheme();
  const { hideNavbar, showNavbar } = useNavbar();
  const shouldReduceMotion = useReducedMotion();

  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll to top cleanly when navigating to /gallery
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // Hide global navbar while fullscreen lightbox is open; always restore on close/unmount
  useEffect(() => {
    if (activeLightboxIndex !== null) {
      hideNavbar();
    } else {
      showNavbar();
    }
    return () => showNavbar();
  }, [activeLightboxIndex, hideNavbar, showNavbar]);

  // Show floating "Back to Top" button once scrolled past Step 02
  useEffect(() => {
    const handleScroll = () => {
      const stepTwoEl = document.getElementById("workflow-step-02");
      if (stepTwoEl) {
        const rect = stepTwoEl.getBoundingClientRect();
        setShowBackToTop(rect.bottom < window.innerHeight * 0.65);
      } else {
        setShowBackToTop(window.scrollY > 900);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setActiveLightboxIndex(null);
  }, []);

  const handleNavigateLightbox = useCallback((nextIndex) => {
    setActiveLightboxIndex(nextIndex);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const isDark = theme === "dark";

  return (
    <motion.main
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-screen overflow-x-clip"
      style={{
        backgroundColor: isDark ? "rgba(5, 16, 36, 0.88)" : "rgba(241, 245, 249, 0.88)",
        backgroundImage: isDark
          ? "radial-gradient(circle at 18% 12%, rgba(0, 245, 212, 0.09), transparent 38%), radial-gradient(circle at 82% 28%, rgba(59, 130, 246, 0.11), transparent 42%), linear-gradient(to right, rgba(34, 211, 238, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.06) 1px, transparent 1px)"
          : "radial-gradient(circle at 18% 12%, rgba(6, 182, 212, 0.09), transparent 38%), linear-gradient(to right, rgba(14, 116, 144, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 116, 144, 0.06) 1px, transparent 1px)",
        backgroundSize: isDark
          ? "100% 100%, 100% 100%, 40px 40px, 40px 40px"
          : "100% 100%, 40px 40px, 40px 40px",
      }}
    >
      {/* Subtle Ambient Blueprint Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -right-24 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#00F5D4]/10 blur-3xl"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-24">
        {/* Section 1: Hero & Project Overview Header */}
        <AnprOverview
          projectMeta={anprProjectMeta}
          steps={anprWorkflowSteps}
        />

        {/* Section 2: Interactive Vertical Workflow Timeline */}
        <WorkflowTimeline
          steps={anprWorkflowSteps}
          onSelectStep={setActiveLightboxIndex}
        />

        {/* Bottom Documentary Footer Note */}
        <div className="mt-16 md:mt-20 pt-8 border-t dark:border-cyan-500/15 border-slate-200/80 text-center">
          <p className="font-mono text-xs tracking-wider dark:text-slate-400 text-slate-500">
            TRUCKSCAN ANPR &amp; IOT SMART GATE · END-TO-END ENGINEERING ARCHIVE
          </p>
        </div>
      </div>

      {/* Section 3: Interactive Fullscreen Lightbox Modal */}
      <ImageLightbox
        steps={anprWorkflowSteps}
        activeIndex={activeLightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />

      {/* Section 4: Floating "Back to Top" Button (appears past Step 02) */}
      <AnimatePresence>
        {showBackToTop && activeLightboxIndex === null && (
          <motion.button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full dark:bg-[#07162E]/90 bg-white/95 backdrop-blur-md border border-cyan-400/50 hover:border-[#00F5D4] dark:text-[#00F5D4] text-cyan-700 shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:shadow-[0_0_32px_rgba(0,245,212,0.45)] transition-colors duration-200"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline font-mono text-xs font-bold uppercase tracking-wider">
              Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.main>
  );
};

export default Gallery;
