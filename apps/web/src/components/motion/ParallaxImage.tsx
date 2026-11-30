"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Image that drifts slower than the page as you scroll (classic depth parallax). */
export function ParallaxImage({
  src,
  alt,
  strength = 14,
  className = "",
}: {
  src: string;
  alt: string;
  /** Percentage the image travels across the viewport pass. */
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const scale = 1 + (strength * 2.2) / 100;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={reduce ? undefined : { y, scale }}
        className="w-full h-full object-cover will-change-transform"
      />
    </div>
  );
}

/** Wrap any content to move it at a different speed than the scroll. */
export function ParallaxLayer({
  children,
  speed = 0.2,
  className = "",
}: {
  children: React.ReactNode;
  /** Positive = slower (floats up), negative = faster. */
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 200, speed * -200]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
