"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import { FINISH_DATA, type PodConfig, type PodFinish } from "@/lib/store";

const PodScene = dynamic(() => import("@/components/three/PodScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const FINISH_META: Record<PodFinish, { description: string }> = {
  arctic: { description: "Clean, bright, disappears into light" },
  graphite: { description: "Urban tone, architectural confidence" },
  sand: { description: "Warm stone, desert-ready calm" },
  slate: { description: "Muted green-grey, forest-native" },
  obsidian: { description: "Deep, bold, maximum contrast" },
};

interface FinishStepProps {
  config: PodConfig;
  onSelect: (finish: PodFinish) => void;
  onNext: () => void;
}

export default function FinishStep({ config, onSelect, onNext }: FinishStepProps) {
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
              Step 2 — Choose finish
            </p>

            <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[0.98] tracking-[-0.02em] text-white mb-4">
              Shape the character. Not just the color.
            </h2>

            <p className="text-[15px] leading-7 text-white/50 max-w-md mb-10">
              Each finish changes how the pod sits in its environment. Pick the tone that matches the landscape you imagine.
            </p>

            {/* Finish cards */}
            <div className="grid gap-4 grid-cols-2 xl:grid-cols-3">
              {(
                Object.entries(FINISH_DATA) as [PodFinish, (typeof FINISH_DATA)[PodFinish]][]
              ).map(([key, data]) => {
                const meta = FINISH_META[key];
                return (
                  <button
                    key={key}
                    onClick={() => onSelect(key)}
                    className={`relative flex flex-col items-center p-5 rounded-[1.75rem] border text-center transition-all duration-300 cursor-pointer min-h-[180px] ${
                      config.finish === key
                        ? "border-white/[0.24] bg-white/[0.11] shadow-[0_24px_54px_rgba(0,0,0,0.28)]"
                        : "border-white/[0.10] bg-white/[0.045] hover:border-white/[0.20] hover:bg-white/[0.07]"
                    }`}
                  >
                    <div
                      className={`absolute top-0 left-4 right-4 h-[2px] rounded-full transition-opacity ${
                        config.finish === key ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ background: "linear-gradient(90deg, #8de4d4, transparent)" }}
                    />
                    <div
                      className="w-11 h-11 rounded-full mb-3 ring-1 ring-white/10"
                      style={{ backgroundColor: data.hex }}
                    />
                    <span className="text-sm font-medium text-white">{data.label}</span>
                    <p className="text-[10px] text-white/35 mt-1 leading-relaxed">{meta.description}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <Button onClick={onNext}>Next</Button>
              <p className="text-[11px] text-white/30">
                The shell sets the mood. Everything else follows.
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
                Preview finish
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
