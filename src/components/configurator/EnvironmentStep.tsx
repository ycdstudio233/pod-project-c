"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ENVIRONMENT_DATA, type PodConfig, type PodEnvironment } from "@/lib/store";

interface EnvironmentStepProps {
  config: PodConfig;
  onSelect: (env: PodEnvironment) => void;
  onNext: () => void;
}

const ENV_ACCENTS: Record<PodEnvironment, string> = {
  desert: "#ffd1a0",
  forest: "#d5f2dc",
  urban: "#eaf3ff",
};

export default function EnvironmentStep({ config, onSelect, onNext }: EnvironmentStepProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-10 lg:py-12">
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/45 mb-3">
            Step 3 of 3
          </p>

          <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-tight text-white mb-2">
            Where will it live?
          </h2>

          <p className="text-sm text-white/45 mb-10">
            Your pod adapts to any landscape. Choose what inspires you.
          </p>

          {/* Environment cards */}
          <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
            {(
              Object.entries(ENVIRONMENT_DATA) as [
                PodEnvironment,
                (typeof ENVIRONMENT_DATA)[PodEnvironment]
              ][]
            ).map(([key, data]) => (
              <button
                key={key}
                onClick={() => onSelect(key)}
                className={`relative flex flex-col items-center justify-center p-8 rounded-[1.75rem] border transition-all duration-300 cursor-pointer aspect-[4/3] ${
                  config.environment === key
                    ? "border-white/[0.24] bg-white/[0.11] shadow-[0_24px_54px_rgba(0,0,0,0.28)]"
                    : "border-white/[0.10] bg-white/[0.045] hover:border-white/[0.20] hover:bg-white/[0.07]"
                }`}
              >
                {config.environment === key && (
                  <div
                    className="absolute top-0 left-6 right-6 h-[2px] rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${ENV_ACCENTS[key]}, transparent)`,
                    }}
                  />
                )}
                <span className="text-2xl font-medium text-white mb-2">{data.label}</span>
                <span className="text-xs text-white/45 leading-relaxed text-center">
                  {data.description}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10">
            <Button onClick={onNext}>See your pod come to life</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
