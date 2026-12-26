"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  tilt?: boolean;
  accent?: "emerald" | "blue" | "mixed";
  id?: string;
}

export function BentoCard({
  children,
  className = "",
  innerClassName = "",
  delay = 0,
  tilt = true,
  accent = "emerald",
  id,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.4, -2.4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.4, 2.4]);

  const enableParallax = isDesktop && tilt;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableParallax || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    mouseX.set(xPct - 0.5);
    mouseY.set(yPct - 0.5);
    setCursor({ x: xPct * 100, y: yPct * 100 });
  };

  const handleMouseEnter = () => {
    if (isDesktop) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const spotlightColor =
    accent === "blue"
      ? "rgba(59, 130, 246, 0.11)"
      : accent === "mixed"
        ? "rgba(16, 185, 129, 0.09)"
        : "rgba(16, 185, 129, 0.10)";

  const hoverBorderClass =
    accent === "blue"
      ? "hover:border-blue-500/40"
      : "hover:border-emerald-500/40";

  return (
    <motion.div
      id={id}
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        enableParallax
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              willChange: "transform",
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215] transition-colors duration-300 ${hoverBorderClass} ${className}`}
    >
      {/* Subtle top hairline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60"
      />

      {/* Desktop-only subtle cursor spotlight */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(420px circle at ${cursor.x}% ${cursor.y}%, ${spotlightColor}, transparent 60%)`,
          }}
        />
      )}

      <div className={`relative z-10 h-full ${innerClassName}`}>{children}</div>
    </motion.div>
  );
}
