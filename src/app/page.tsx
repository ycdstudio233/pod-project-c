"use client";

import { useRef, useCallback, useState } from "react";
import Hero from "@/components/sections/Hero";
import StorySection from "@/components/sections/StorySection";
import SizeStep from "@/components/configurator/SizeStep";
import FinishStep from "@/components/configurator/FinishStep";
import EnvironmentStep from "@/components/configurator/EnvironmentStep";
import Summary from "@/components/sections/Summary";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import ProgressDock from "@/components/ui/ProgressBar";
import {
  DEFAULT_CONFIG,
  SIZE_DATA,
  FINISH_DATA,
  type PodConfig,
} from "@/lib/store";

type SectionId =
  | "hero"
  | "transition"
  | "size"
  | "story-1"
  | "finish"
  | "story-2"
  | "environment"
  | "story-3"
  | "summary"
  | "contact";

export default function Home() {
  const [config, setConfig] = useState<PodConfig>(DEFAULT_CONFIG);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const setRef = useCallback(
    (id: SectionId) => (el: HTMLElement | null) => {
      sectionRefs.current[id] = el;
    },
    []
  );

  const scrollTo = useCallback((id: SectionId) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const updateConfig = useCallback((partial: Partial<PodConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const configLabel = `${config.size} · ${FINISH_DATA[config.finish].label} · ${config.environment}`;

  return (
    <main className="relative z-10">
      <ProgressDock configLabel={configLabel} />

      {/* Hero */}
      <div ref={setRef("hero")} id="hero">
        <Hero config={config} onExplore={() => scrollTo("transition")} />
      </div>

      {/* Transition — immersive story */}
      <div ref={setRef("transition")} id="transition">
        <StorySection
          eyebrow="Step into the preview"
          headline="This is not a catalog. It is a guided arrival."
          subtext="You never start from scratch here. Every screen narrows the field, keeps the quality high, and helps the right version reveal itself quickly."
          image="/story-sanctuary.png"
          ctaLabel="Begin with the footprint"
          onCta={() => scrollTo("size")}
        />
      </div>

      {/* Size */}
      <div ref={setRef("size")} id="size">
        <SizeStep
          config={config}
          onSelect={(size) => updateConfig({ size })}
          onNext={() => scrollTo("story-1")}
        />
      </div>

      {/* Story 1 */}
      <div ref={setRef("story-1")} id="story-1">
        <StorySection
          eyebrow="A place of your own"
          headline="Space that feels resolved before you step inside."
          subtext="The pod is pre-composed to feel calm immediately. No noise, no layout anxiety, no pile of choices asking for permission."
          image="/story-sanctuary-closeup.png"
          ctaLabel="Shape the footprint"
          onCta={() => scrollTo("finish")}
        />
      </div>

      {/* Finish */}
      <div ref={setRef("finish")} id="finish">
        <FinishStep
          config={config}
          onSelect={(finish) => updateConfig({ finish })}
          onNext={() => scrollTo("story-2")}
        />
      </div>

      {/* Story 2 */}
      <div ref={setRef("story-2")} id="story-2">
        <StorySection
          eyebrow="Built for anywhere"
          headline="Engineered to settle into any terrain."
          subtext="Desert heat, mountain cold, city rooftops. The structure adapts. The experience stays the same."
          image="/story-backyard.png"
          ctaLabel="Choose the setting"
          onCta={() => scrollTo("environment")}
        />
      </div>

      {/* Environment */}
      <div ref={setRef("environment")} id="environment">
        <EnvironmentStep
          config={config}
          onSelect={(environment) => updateConfig({ environment })}
          onNext={() => scrollTo("story-3")}
        />
      </div>

      {/* Story 3 */}
      <div ref={setRef("story-3")} id="story-3">
        <StorySection
          eyebrow="Designed to disappear"
          headline="It doesn't compete with the view. It becomes part of it."
          subtext="Minimal footprint. Maximum presence. The architecture recedes so the landscape can lead."
          image="/story-landscape.png"
          ctaLabel="See your configuration"
          onCta={() => scrollTo("summary")}
        />
      </div>

      {/* Summary */}
      <div ref={setRef("summary")} id="summary">
        <Summary
          config={config}
          onStartProject={() => scrollTo("contact")}
        />
      </div>

      {/* Process */}
      <div id="process">
        <Process />
      </div>

      {/* Testimonials */}
      <div id="testimonials">
        <Testimonials />
      </div>

      {/* Contact */}
      <div ref={setRef("contact")} id="contact">
        <Contact config={config} />
      </div>
    </main>
  );
}
