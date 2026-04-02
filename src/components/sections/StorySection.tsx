"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";

interface StorySectionProps {
  eyebrow: string;
  headline: string;
  subtext: string;
  image: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export default function StorySection({
  eyebrow,
  headline,
  subtext,
  image,
  ctaLabel,
  onCta,
}: StorySectionProps) {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image */}
      <Image
        src={image}
        alt=""
        fill
        className="object-cover story-mask"
        priority={false}
      />

      {/* Dark overlay gradient for text readability */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,5,7,0.18),rgba(4,5,7,0.58)_48%,rgba(4,5,7,0.94)_100%)]" />

      {/* Content — bottom aligned */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 lg:px-10 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-5">
            {eyebrow}
          </p>

          <h2 className="text-[clamp(2.5rem,5vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.02em] text-white">
            {headline}
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60 max-w-lg">
            {subtext}
          </p>

          {ctaLabel && onCta && (
            <div className="mt-8">
              <Button variant="secondary" onClick={onCta}>
                {ctaLabel}
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
