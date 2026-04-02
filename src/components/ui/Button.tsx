"use client";

import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-white/40";

  const variants = {
    primary:
      "text-slate-950 font-medium tracking-[0.16em] uppercase text-sm",
    secondary:
      "border border-white/15 bg-white/[0.06] text-white font-medium tracking-[0.16em] uppercase text-sm hover:border-white/28 hover:bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
    ghost:
      "text-white/70 hover:text-white font-medium tracking-[0.1em] uppercase text-sm",
  };

  const sizes = {
    sm: "px-5 py-2.5",
    md: "px-6 py-3",
    lg: "px-8 py-3.5",
  };

  // Primary gets gradient background via inline style
  const primaryStyle =
    variant === "primary"
      ? {
          background:
            "linear-gradient(135deg, #baf7eb 0%, #82e2d0 35%, #4bbca9 100%)",
          boxShadow: "0 18px 40px rgba(76, 189, 169, 0.3)",
        }
      : {};

  return (
    <motion.button
      whileHover={{
        y: variant === "primary" ? -1 : 0,
        scale: variant === "primary" ? 1 : 1.02,
        boxShadow:
          variant === "primary"
            ? "0 24px 56px rgba(76, 189, 169, 0.38)"
            : undefined,
      }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      style={primaryStyle}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        disabled ? "opacity-40 pointer-events-none" : ""
      } ${className}`}
    >
      {children}
    </motion.button>
  );
}
