"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const STEPS = [
  { id: "hero", label: "01 Preview" },
  { id: "size", label: "02 Size" },
  { id: "finish", label: "03 Finish" },
  { id: "environment", label: "04 Setting" },
  { id: "summary", label: "05 Price" },
  { id: "contact", label: "06 Project" },
];

export default function ProgressDock({ configLabel }: { configLabel: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Progress line */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px]">
        <motion.div
          className="h-full origin-left"
          style={{
            scaleX,
            background: "linear-gradient(90deg, #8de4d4, #57cbb8)",
          }}
        />
      </div>

      {/* Nav dock */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 surface-panel rounded-full px-2 py-1.5">
        {STEPS.map((step) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            className="px-3 py-1.5 rounded-full text-[10px] tracking-[0.15em] uppercase text-white/50 hover:text-white/80 hover:bg-white/[0.06] transition-all"
          >
            {step.label}
          </a>
        ))}
        <div className="ml-2 pl-3 border-l border-white/10">
          <p className="text-[9px] tracking-[0.15em] uppercase text-[#8de4d4]">Current Pod</p>
          <p className="text-[10px] text-white/60">{configLabel}</p>
        </div>
      </nav>
    </>
  );
}
