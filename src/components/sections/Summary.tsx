"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import {
  SIZE_DATA,
  FINISH_DATA,
  ENVIRONMENT_DATA,
  calculatePrice,
  formatPrice,
  type PodConfig,
} from "@/lib/store";

const PodScene = dynamic(() => import("@/components/three/PodScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

interface SummaryProps {
  config: PodConfig;
  onStartProject: () => void;
}

export default function Summary({ config, onStartProject }: SummaryProps) {
  const price = calculatePrice(config);
  const sizeData = SIZE_DATA[config.size];
  const finishData = FINISH_DATA[config.finish];
  const envData = ENVIRONMENT_DATA[config.environment];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-10 lg:py-12">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(460px,1.05fr)_minmax(0,0.95fr)] gap-8 items-center">
          {/* Left — 3D */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[520px] rounded-[1.8rem] overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(20,28,36,0.9), rgba(14,20,28,0.95))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.5)",
            }}
          >
            <PodScene config={config} interactive />
          </motion.div>

          {/* Right — Summary panel */}
          <div className="flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-[11px] uppercase tracking-[0.3em] text-white/50 mb-3"
            >
              Your configuration
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06 }}
              viewport={{ once: true }}
              className="text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1] tracking-tight text-white mb-6"
            >
              Pod 7 — {sizeData.label}
            </motion.h2>

            {/* Price panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="surface-panel rounded-[1.9rem] p-6"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
                Estimated from
              </p>
              <p className="text-5xl font-medium tracking-[-0.04em] text-white">
                {formatPrice(price)}
              </p>
              <p className="text-xs text-white/40 mt-1">
                Final pricing based on site assessment
              </p>

              {/* Config summary */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">Size</p>
                  <p className="text-sm text-white mt-1">{sizeData.label}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">{sizeData.dimensions}</p>
                </div>
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">Finish</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="w-3 h-3 rounded-full ring-1 ring-white/10"
                      style={{ backgroundColor: finishData.hex }}
                    />
                    <p className="text-sm text-white">{finishData.label}</p>
                  </div>
                </div>
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">Environment</p>
                  <p className="text-sm text-white mt-1">{envData.label}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <Button onClick={onStartProject} size="lg">
                Start your project
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
