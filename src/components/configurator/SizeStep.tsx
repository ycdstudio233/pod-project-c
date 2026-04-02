"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import { SIZE_DATA, formatPrice, type PodConfig, type PodSize } from "@/lib/store";

const PodScene = dynamic(() => import("@/components/three/PodScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const SIZE_META: Record<PodSize, { description: string; meta: string; recommended?: boolean }> = {
  S: {
    description: "A compact retreat for focused work, guest stays, and one-person resets.",
    meta: "fastest deployment",
  },
  M: {
    description: "The balanced everyday pod with room to live, host, and breathe.",
    meta: "best seller",
    recommended: true,
  },
  L: {
    description: "A wider footprint with long views, generous circulation, and slower mornings.",
    meta: "maximum presence",
  },
};

interface SizeStepProps {
  config: PodConfig;
  onSelect: (size: PodSize) => void;
  onNext: () => void;
}

export default function SizeStep({ config, onSelect, onNext }: SizeStepProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-10 lg:py-12">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(520px,0.95fr)] gap-8 items-start">
          {/* Left — Controls */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/40 mb-4">
              Step 1 — Choose size
            </p>

            <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[0.98] tracking-[-0.02em] text-white mb-4">
              Pick the pod that already fits your life.
            </h2>

            <p className="text-[15px] leading-7 text-white/50 max-w-md mb-3">
              Start with scale. The right footprint changes how the pod feels before any material choice does.
            </p>

            <p className="text-[12px] text-white/30 mb-10">
              Most projects begin with {SIZE_DATA.M.label} because it balances calm, usability, and speed.
            </p>

            {/* Size cards */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {(Object.entries(SIZE_DATA) as [PodSize, (typeof SIZE_DATA)[PodSize]][]).map(
                ([key, data]) => {
                  const meta = SIZE_META[key];
                  return (
                    <button
                      key={key}
                      onClick={() => onSelect(key)}
                      className={`relative flex flex-col items-start p-5 rounded-[1.75rem] border text-left transition-all duration-300 cursor-pointer min-h-[228px] ${
                        config.size === key
                          ? "border-white/[0.24] bg-white/[0.11] shadow-[0_24px_54px_rgba(0,0,0,0.28)]"
                          : "border-white/[0.10] bg-white/[0.045] hover:border-white/[0.20] hover:bg-white/[0.07]"
                      }`}
                    >
                      {/* Accent bar */}
                      <div
                        className={`absolute top-0 left-5 right-5 h-[2px] rounded-full transition-opacity ${
                          config.size === key ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ background: "linear-gradient(90deg, #8de4d4, transparent)" }}
                      />

                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[11px] text-white/30 uppercase">{key}</span>
                        {meta.recommended && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] tracking-[0.1em] uppercase bg-white/[0.06] border border-white/[0.1] text-[#8de4d4]">
                            Recommended
                          </span>
                        )}
                      </div>

                      <span className="text-xl font-medium text-white">{data.label}</span>
                      <p className="text-[13px] text-white/40 mt-2 leading-relaxed">
                        {meta.description}
                      </p>
                      <span className="text-[12px] text-white/30 mt-auto pt-4">
                        {data.sqft} sq ft · {meta.meta}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <Button onClick={onNext}>Next</Button>
              <p className="text-[11px] text-white/30">
                Every path is pre-tuned. You are choosing direction, not assembling parts.
              </p>
            </div>
          </motion.div>

          {/* Right — 3D Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative h-[460px] md:h-[560px] rounded-[1.8rem] overflow-hidden lg:sticky lg:top-24"
            style={{
              background: "linear-gradient(135deg, rgba(20,28,36,0.9), rgba(14,20,28,0.95))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.5)",
            }}
          >
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 rounded-full text-[9px] tracking-[0.2em] uppercase bg-white/[0.06] border border-white/[0.08] text-[#8de4d4]">
                Choose your size
              </span>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
              <span className="px-3 py-1 rounded-full text-[9px] tracking-[0.15em] uppercase bg-black/30 border border-white/[0.06] text-white/40">
                Drag to orbit
              </span>
            </div>
            <PodScene config={config} interactive />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
