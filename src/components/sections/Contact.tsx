"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { calculatePrice, formatPrice, type PodConfig } from "@/lib/store";

interface ContactProps {
  config: PodConfig;
}

const LOCATION_PRESETS = [
  "Backyard in California",
  "Desert plot in the Southwest",
  "Mountain retreat",
  "Urban rooftop",
];

const TIMELINE_OPTIONS = [
  {
    value: "soon",
    label: "Soon",
    meta: "Within 3 months",
    accent: "#8de4d4",
  },
  {
    value: "year",
    label: "This year",
    meta: "Within 12 months",
    accent: "#c0f4eb",
  },
  {
    value: "exploring",
    label: "Exploring",
    meta: "Flexible timeline",
    accent: "#d9fbf5",
  },
];

export default function Contact({ config }: ContactProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [location, setLocation] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const price = calculatePrice(config);
  const stepLabels = ["Where will this go?", "Timeline", "Contact info"];

  const canContinue = useMemo(() => {
    if (stepIndex === 0) return location.trim().length > 2;
    if (stepIndex === 1) return timeline.length > 0;
    return name.trim().length > 1 && /\S+@\S+\.\S+/.test(email);
  }, [stepIndex, location, timeline, name, email]);

  const handleNext = () => {
    if (stepIndex < 2) {
      setStepIndex(stepIndex + 1);
    } else {
      // PLACEHOLDER: Wire to CRM / API
      console.log("Submitted:", { location, timeline, name, email, config });
      setSubmitted(true);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-10 lg:py-12">
      <div className="w-full max-w-[1480px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(340px,0.82fr)] gap-8">
          {/* Left — Form */}
          <div className="flex flex-col">
            {!submitted ? (
              <>
                {/* Step indicators */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {stepLabels.map((label, i) => (
                    <span
                      key={label}
                      className={`px-3 py-1.5 rounded-full text-[11px] tracking-wider border transition-all ${
                        i === stepIndex
                          ? "border-white/[0.18] bg-white/10 text-white"
                          : "border-white/[0.08] bg-white/[0.03] text-white/40"
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {stepIndex === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-tight text-white mb-2">
                        Where will your pod go?
                      </h2>
                      <p className="text-sm text-white/50 mb-6">
                        A general area is fine — we&apos;ll figure out the details together.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {LOCATION_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            onClick={() => setLocation(preset)}
                            className={`px-4 py-2 rounded-full text-xs border transition-all cursor-pointer ${
                              location === preset
                                ? "border-white/20 bg-white/10 text-white"
                                : "border-white/[0.08] bg-white/[0.03] text-white/50 hover:border-white/15 hover:text-white/70"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        placeholder="Or type your location..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-5 py-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/25 transition-colors"
                      />
                    </motion.div>
                  )}

                  {stepIndex === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-tight text-white mb-2">
                        When are you thinking?
                      </h2>
                      <p className="text-sm text-white/50 mb-6">
                        No commitment — just helps us plan.
                      </p>

                      <div className="grid gap-3 md:grid-cols-3">
                        {TIMELINE_OPTIONS.map((opt) => (
                          <motion.button
                            key={opt.value}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setTimeline(opt.value)}
                            className={`relative flex flex-col items-start p-5 rounded-[1.2rem] border transition-all cursor-pointer ${
                              timeline === opt.value
                                ? "border-white/[0.24] bg-white/[0.11]"
                                : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16]"
                            }`}
                          >
                            {timeline === opt.value && (
                              <div
                                className="absolute top-0 left-4 right-4 h-[2px] rounded-full"
                                style={{
                                  background: `linear-gradient(90deg, ${opt.accent}, transparent)`,
                                }}
                              />
                            )}
                            <span className="text-base font-medium text-white">
                              {opt.label}
                            </span>
                            <span className="text-[11px] text-white/40 mt-1">
                              {opt.meta}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {stepIndex === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-tight text-white mb-2">
                        How can we reach you?
                      </h2>
                      <p className="text-sm text-white/50 mb-6">
                        We&apos;ll guide you through everything from here.
                      </p>

                      <div className="grid gap-4 md:grid-cols-2">
                        <input
                          type="text"
                          placeholder="How should we address you?"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-5 py-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/25 transition-colors"
                        />
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-5 py-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/25 transition-colors"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-8 flex items-center gap-3">
                  {stepIndex > 0 && (
                    <Button variant="ghost" onClick={() => setStepIndex(stepIndex - 1)}>
                      Back
                    </Button>
                  )}
                  <Button onClick={handleNext} disabled={!canContinue}>
                    {stepIndex === 2 ? "Start your project" : "Continue"}
                  </Button>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="surface-panel rounded-[1.8rem] p-8 max-w-2xl"
              >
                <div className="w-12 h-12 rounded-full bg-[#8de4d4]/10 flex items-center justify-center mb-5">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8de4d4"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-medium text-white mb-3">
                  You&apos;re in
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  We&apos;ll be in touch within 24 hours with a personalized plan.
                  From site check to delivery — we guide everything.
                </p>
              </motion.div>
            )}
          </div>

          {/* Right — Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="surface-panel-strong rounded-[2rem] p-6 h-fit lg:sticky lg:top-20"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
              Your pod
            </p>
            <h3 className="text-3xl font-medium text-white">
              {formatPrice(price)}
            </h3>
            <p className="mt-3 text-sm text-white/50">
              {config.environment.charAt(0).toUpperCase() + config.environment.slice(1)}
              {location ? ` · ${location}` : ""}
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                <p className="text-[11px] text-white/40 uppercase tracking-wider mb-2">
                  What happens next
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  We align on site, timing, and fit. Then move to design confirmation and scheduling.
                </p>
              </div>
              <div className="rounded-[1.4rem] border border-white/[0.10] bg-white/[0.045] p-4">
                <p className="text-[11px] text-white/40 uppercase tracking-wider mb-2">
                  Why this feels easier
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  One team handles everything — permitting, delivery, setup. You just choose where.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
