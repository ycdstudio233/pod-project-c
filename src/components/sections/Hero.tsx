"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import type { PodConfig } from "@/lib/store";

const PodScene = dynamic(() => import("@/components/three/PodScene"), {
  ssr: false,
  loading: () => null,
});

interface HeroProps {
  config: PodConfig;
  onExplore: () => void;
}

export default function Hero({ config, onExplore }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Ambient glows */}
      <div className="absolute top-12 left-16 w-[72px] h-[72px] rounded-full bg-emerald-300/[0.16] blur-[120px]" />
      <div className="absolute top-20 right-24 w-[96px] h-[96px] rounded-full bg-sky-300/[0.12] blur-[140px]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.8), transparent 80%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-8 items-center">
          {/* Left — Text */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex mb-6"
            >
              <span className="surface-panel rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-white/50">
                Modular living, tuned into a product experience
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="text-[clamp(2.8rem,5.5vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.02em] text-white"
            >
              A private place in the world, already composed for you.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="mt-8 text-[17px] leading-8 text-white/55 max-w-[440px]"
            >
              Choose the footprint, shell, and setting. We handle the complexity behind the scenes so the pod already feels like yours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex items-center gap-5"
            >
              <Button onClick={onExplore} size="lg">
                Explore your pod
              </Button>
              <p className="text-[11px] text-white/35 tracking-wide">
                Pre-configured paths. No dead ends.
              </p>
            </motion.div>
          </div>

          {/* Right — 3D Preview in panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="relative h-[420px] md:h-[500px] lg:h-[540px] rounded-[1.8rem] overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(20,28,36,0.9), rgba(14,20,28,0.95))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.5)",
            }}
          >
            {/* Label */}
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 rounded-full text-[9px] tracking-[0.2em] uppercase bg-white/[0.06] border border-white/[0.08] text-[#8de4d4]">
                Preview Pod
              </span>
            </div>
            <PodScene config={config} />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="surface-panel px-5 py-2 rounded-full">
          <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase">
            Scroll to continue
          </p>
        </div>
      </motion.div>
    </section>
  );
}
