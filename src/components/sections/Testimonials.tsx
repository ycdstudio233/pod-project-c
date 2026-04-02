"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "We went from first call to moving my parents into their own backyard suite in under two months. Nothing else came close.",
    name: "Julie K.",
    location: "Berkeley, CA",
    context: "Suite · Desert Sand",
  },
  {
    quote:
      "I expected the usual construction chaos. Instead, it arrived on a truck and was ready by Friday. The quality is genuinely beautiful.",
    name: "Marcus & Priya R.",
    location: "Austin, TX",
    context: "Residence · Arctic White",
  },
  {
    quote:
      "The configurator made it feel like buying a car, not building a house. Transparent price, clear timeline, zero stress.",
    name: "Tomás L.",
    location: "Portland, OR",
    context: "Studio · Graphite",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/45 mb-3">
            From our residents
          </p>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-medium leading-[1.1] tracking-tight text-white">
            People who chose Pod 7
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[1.75rem] border border-white/[0.10] bg-white/[0.045] p-6 flex flex-col justify-between"
            >
              {/* Quote */}
              <div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mb-4 opacity-20"
                >
                  <path
                    d="M3 21c3-6 4-10 4-14H3V3h8v4c0 6-2 10-5 14H3zm11 0c3-6 4-10 4-14h-4V3h8v4c0 6-2 10-5 14h-3z"
                    fill="white"
                  />
                </svg>
                <p className="text-[15px] text-white/70 leading-relaxed mb-6">
                  {t.quote}
                </p>
              </div>

              {/* Attribution */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-[11px] text-white/40">{t.location}</p>
                </div>
                <span className="text-[10px] tracking-wider text-[#8de4d4]/50 uppercase">
                  {t.context}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
