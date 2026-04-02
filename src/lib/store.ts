"use client";

import { createContext, useContext } from "react";

// ── Pod Configuration Types ──────────────────────────────────────────

export type PodSize = "S" | "M" | "L";
export type PodFinish = "arctic" | "graphite" | "sand" | "slate" | "obsidian";
export type PodEnvironment = "desert" | "forest" | "urban";
export type WindowStyle = "panoramic" | "minimal" | "split";

export interface PodConfig {
  size: PodSize;
  finish: PodFinish;
  environment: PodEnvironment;
  windowStyle: WindowStyle;
  interiorLighting: "day" | "night";
}

// ── Size dimensions & pricing ────────────────────────────────────────

export const SIZE_DATA: Record<
  PodSize,
  { label: string; dimensions: string; sqft: number; basePrice: number }
> = {
  S: {
    label: "Studio",
    dimensions: '12\' × 8\'',
    sqft: 96,
    basePrice: 49_500,
  },
  M: {
    label: "Suite",
    dimensions: '20\' × 10\'',
    sqft: 200,
    basePrice: 78_000,
  },
  L: {
    label: "Residence",
    dimensions: '28\' × 12\'',
    sqft: 336,
    basePrice: 112_000,
  },
};

// ── Finish colors (for 3D material) ─────────────────────────────────

export const FINISH_DATA: Record<
  PodFinish,
  { label: string; hex: string; price: number }
> = {
  arctic: { label: "Arctic White", hex: "#e8e4df", price: 0 },
  graphite: { label: "Graphite", hex: "#3a3a3c", price: 1_200 },
  sand: { label: "Desert Sand", hex: "#c2a882", price: 800 },
  slate: { label: "Slate Blue", hex: "#5a6f7e", price: 1_000 },
  obsidian: { label: "Obsidian", hex: "#1c1c1e", price: 1_500 },
};

// ── Environment descriptions ────────────────────────────────────────

export const ENVIRONMENT_DATA: Record<
  PodEnvironment,
  { label: string; description: string }
> = {
  desert: {
    label: "Desert",
    description: "Open landscapes, golden light, infinite horizon",
  },
  forest: {
    label: "Forest",
    description: "Surrounded by trees, morning mist, natural silence",
  },
  urban: {
    label: "Urban",
    description: "Rooftops, city pulse, elevated living",
  },
};

// ── Default configuration ───────────────────────────────────────────

export const DEFAULT_CONFIG: PodConfig = {
  size: "M",
  finish: "arctic",
  environment: "desert",
  windowStyle: "panoramic",
  interiorLighting: "day",
};

// ── Price calculator ────────────────────────────────────────────────

export function calculatePrice(config: PodConfig): number {
  const base = SIZE_DATA[config.size].basePrice;
  const finish = FINISH_DATA[config.finish].price;
  const window = config.windowStyle === "panoramic" ? 2_500 : config.windowStyle === "split" ? 1_200 : 0;
  return base + finish + window;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

// ── Journey steps ───────────────────────────────────────────────────

export type JourneyStep =
  | "hero"
  | "story-1"
  | "size"
  | "story-2"
  | "finish"
  | "story-3"
  | "environment"
  | "summary"
  | "contact";

export const JOURNEY_STEPS: JourneyStep[] = [
  "hero",
  "story-1",
  "size",
  "story-2",
  "finish",
  "story-3",
  "environment",
  "summary",
  "contact",
];
