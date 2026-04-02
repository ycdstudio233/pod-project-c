"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const SPECS = [
  "Engineered steel frame with 10-year structural warranty",
  "Triple-pane insulated glazing, argon-filled",
  "Mini-split HVAC — heating & cooling included",
  "Engineered hardwood flooring throughout",
  "Pre-wired electrical with LED panel lighting",
  "Plumbing-ready for kitchen and bathroom hookup",
  "Insulated wall & roof panels — R-21 / R-38",
  "Smart lock and pre-wired for home automation",
];

export default function Summary({ config, onStartProject }: SummaryProps) {
  const [specsOpen, setSpecsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const price = calculatePrice(config);
  const sizeData = SIZE_DATA[config.size];
  const finishData = FINISH_DATA[config.finish];
  const envData = ENVIRONMENT_DATA[config.environment];
  const monthlyEstimate = Math.round(price / 120); // ~10yr financing estimate

  const shareConfig = () => {
    const params = new URLSearchParams({
      size: config.size,
      finish: config.finish,
      env: config.environment,
    });
    const url = `${window.location.origin}?${params.toString()}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-10 lg:py-12">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(460px,1.05fr)_minmax(0,0.95fr)] gap-8 items-start">
          {/* Left — 3D */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[520px] rounded-[1.8rem] overflow-hidden lg:sticky lg:top-24"
            style={{
              background:
                "linear-gradient(135deg, rgba(20,28,36,0.9), rgba(14,20,28,0.95))",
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
                or ~{formatPrice(monthlyEstimate)}/mo with financing
              </p>

              {/* Price breakdown */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] space-y-2">
                <div className="flex justify-between text-[13px]">
                  <span className="text-white/50">
                    {sizeData.label} base ({sizeData.sqft} sq ft)
                  </span>
                  <span className="text-white/70">
                    {formatPrice(sizeData.basePrice)}
                  </span>
                </div>
                {finishData.price > 0 && (
                  <div className="flex justify-between text-[13px]">
                    <span className="text-white/50">
                      {finishData.label} finish
                    </span>
                    <span className="text-white/70">
                      +{formatPrice(finishData.price)}
                    </span>
                  </div>
                )}
                {config.windowStyle !== "minimal" && (
                  <div className="flex justify-between text-[13px]">
                    <span className="text-white/50">
                      {config.windowStyle === "panoramic"
                        ? "Panoramic"
                        : "Split"}{" "}
                      windows
                    </span>
                    <span className="text-white/70">
                      +{formatPrice(
                        config.windowStyle === "panoramic" ? 2500 : 1200
                      )}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[13px] mt-1">
                  <span className="text-white/50">Delivery & setup</span>
                  <span className="text-[#8de4d4]/70">Included</span>
                </div>
              </div>

              {/* Config summary cards */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">
                    Size
                  </p>
                  <p className="text-sm text-white mt-1">{sizeData.label}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">
                    {sizeData.dimensions}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">
                    Finish
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="w-3 h-3 rounded-full ring-1 ring-white/10"
                      style={{ backgroundColor: finishData.hex }}
                    />
                    <p className="text-sm text-white">{finishData.label}</p>
                  </div>
                </div>
                <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">
                    Environment
                  </p>
                  <p className="text-sm text-white mt-1">{envData.label}</p>
                </div>
              </div>
            </motion.div>

            {/* What's Included */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="mt-4"
            >
              <button
                onClick={() => setSpecsOpen(!specsOpen)}
                className="w-full flex items-center justify-between rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] px-5 py-4 cursor-pointer transition-colors hover:bg-white/[0.07]"
              >
                <span className="text-sm text-white/70">
                  What&apos;s included in every pod
                </span>
                <motion.svg
                  animate={{ rotate: specsOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </motion.svg>
              </button>
              <AnimatePresence>
                {specsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pt-3 pb-1 space-y-2.5">
                      {SPECS.map((spec) => (
                        <div key={spec} className="flex items-start gap-2.5">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#8de4d4"
                            strokeWidth="2"
                            strokeLinecap="round"
                            className="mt-0.5 shrink-0"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span className="text-[13px] text-white/50 leading-snug">
                            {spec}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button onClick={onStartProject} size="lg">
                Start your project
              </Button>
              <button
                onClick={shareConfig}
                className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/[0.10] bg-white/[0.045] text-[13px] text-white/60 hover:bg-white/[0.07] hover:text-white/80 transition-all cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                {copied ? "Link copied!" : "Share configuration"}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
