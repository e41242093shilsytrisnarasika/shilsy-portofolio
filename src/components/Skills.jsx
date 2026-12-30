import React from "react";

const CORE_TECH_STACK = [
  { name: "Python", domain: "web" },
  { name: "React", domain: "web" },
  { name: "FastAPI", domain: "web" },
  { name: "Tailwind CSS", domain: "web" },
  { name: "YOLO / ONNX", domain: "ai" },
  { name: "Raspberry Pi", domain: "iot" },
  { name: "ESP32", domain: "iot" },
  { name: "Langflow / n8n", domain: "ai" },
  { name: "Laravel", domain: "web" },
  { name: "Rust", domain: "web" },
];

const DOMAIN_STYLES = {
  web: {
    dot: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.75)]",
    hover:
      "dark:hover:border-cyan-400/50 hover:border-cyan-500/60 dark:hover:shadow-[0_0_16px_rgba(34,211,238,0.2)]",
  },
  ai: {
    dot: "bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.75)]",
    hover:
      "dark:hover:border-violet-400/50 hover:border-violet-500/60 dark:hover:shadow-[0_0_16px_rgba(167,139,250,0.2)]",
  },
  iot: {
    dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]",
    hover:
      "dark:hover:border-emerald-400/50 hover:border-emerald-500/60 dark:hover:shadow-[0_0_16px_rgba(52,211,153,0.2)]",
  },
};

const Skills = () => {
  return (
    <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-6 justify-center md:justify-start w-full max-w-2xl">
      {CORE_TECH_STACK.map(({ name, domain }) => {
        const style = DOMAIN_STYLES[domain] || DOMAIN_STYLES.web;
        return (
          <span
            key={name}
            className={`inline-flex items-center gap-2 px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium dark:text-white/95 text-slate-700 rounded-full border dark:border-white/20 border-slate-300 dark:bg-white/10 bg-white/90 backdrop-blur-md shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 dark:hover:bg-white/15 hover:bg-slate-50 cursor-default select-none ${style.hover}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`}
            />
            <span>{name}</span>
          </span>
        );
      })}
    </div>
  );
};

export default Skills;
