"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Configure",
    duration: "~15 min",
    description:
      "Choose your size, finish, and environment. See real-time pricing. No account needed.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8de4d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Site Check",
    duration: "1–2 weeks",
    description:
      "We assess your location, handle permitting requirements, and confirm feasibility — at no cost.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8de4d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Production",
    duration: "4–6 weeks",
    description:
      "Your pod is manufactured off-site in controlled conditions. Quality checked at every stage.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8de4d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20" />
        <path d="M5 20V8l7-5 7 5v12" />
        <path d="M9 20v-4h6v4" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Delivery & Setup",
    duration: "1–2 days",
    description:
      "Delivered to your site, placed, and connected. Walk in the same week. We handle everything.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8de4d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/45 mb-3">
            How it works
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-tight text-white mb-3">
            Four steps. One team. No surprises.
          </h2>
          <p className="text-sm text-white/45 max-w-xl mx-auto">
            Most projects go from first click to move-in in 8–10 weeks.
            We guide everything so you never have to chase contractors or pull permits.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative rounded-[1.75rem] border border-white/[0.10] bg-white/[0.045] p-6 flex flex-col"
            >
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-[1px] bg-white/10" />
              )}

              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-[11px] tracking-wider text-white/30 uppercase">
                  {step.duration}
                </span>
              </div>

              <p className="text-[10px] text-[#8de4d4]/60 tracking-[0.2em] uppercase mb-1">
                {step.number}
              </p>
              <h3 className="text-lg font-medium text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[13px] text-white/50 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-6"
        >
          {[
            "Guaranteed up-front pricing",
            "1-year workmanship warranty",
            "10-year structural warranty",
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 text-[12px] text-white/45"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8de4d4" strokeWidth="2" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
