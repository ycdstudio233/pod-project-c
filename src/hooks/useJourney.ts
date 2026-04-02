"use client";

import { useState, useCallback } from "react";
import { DEFAULT_CONFIG, JOURNEY_STEPS, type PodConfig, type JourneyStep } from "@/lib/store";

export function useJourney() {
  const [currentStep, setCurrentStep] = useState<JourneyStep>("hero");
  const [config, setConfig] = useState<PodConfig>(DEFAULT_CONFIG);
  const [transitioning, setTransitioning] = useState(false);

  const currentIndex = JOURNEY_STEPS.indexOf(currentStep);

  const goToStep = useCallback(
    (step: JourneyStep) => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrentStep(step);
        setTransitioning(false);
      }, 600);
    },
    []
  );

  const nextStep = useCallback(() => {
    const next = JOURNEY_STEPS[currentIndex + 1];
    if (next) goToStep(next);
  }, [currentIndex, goToStep]);

  const prevStep = useCallback(() => {
    const prev = JOURNEY_STEPS[currentIndex - 1];
    if (prev) goToStep(prev);
  }, [currentIndex, goToStep]);

  const updateConfig = useCallback(
    (partial: Partial<PodConfig>) => {
      setConfig((prev) => ({ ...prev, ...partial }));
    },
    []
  );

  return {
    currentStep,
    config,
    transitioning,
    currentIndex,
    totalSteps: JOURNEY_STEPS.length,
    goToStep,
    nextStep,
    prevStep,
    updateConfig,
  };
}
