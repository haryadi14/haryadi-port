"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface ParallaxFrameProps {
  src?: string;
  alt: string;
  loading?: "eager" | "lazy";
  imagePosition?: "object-top" | "object-center";
  aspectClass?: string;
  fallbackLabel?: string;
  fallbackTags?: string[];
  children?: ReactNode;
}

export function ParallaxFrame({
  src,
  alt,
  loading = "lazy",
  imagePosition = "object-top",
  aspectClass = "aspect-[16/10]",
  fallbackLabel,
  fallbackTags,
  children,
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const enableParallax = isDesktop && !prefersReducedMotion && !!src && !imgError;

  return (
    <div
      ref={frameRef}
      className={`relative w-full overflow-hidden bg-[#09090B] ${aspectClass}`}
    >
      {src && !imgError ? (
        <motion.div
          style={enableParallax ? { y, willChange: "transform" } : undefined}
          className="absolute inset-0"
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            decoding="async"
            onError={() => setImgError(true)}
            className={`h-full w-full object-contain ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </motion.div>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-transparent bg-[#0c0c0f] p-5 text-center">
          <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#27272A] bg-[#121215] font-mono text-xs text-emerald-400">
            SYS
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              {fallbackLabel || "System Architecture"}
            </p>
            {fallbackTags && fallbackTags.length > 0 && (
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {fallbackTags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#27272A] bg-[#121215] px-2 py-0.5 font-mono text-[10px] text-[#FAFAFA]/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}
