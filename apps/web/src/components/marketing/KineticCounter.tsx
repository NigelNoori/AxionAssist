"use client";

import React, { useEffect, useRef, useState } from "react";

interface KineticCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

export const KineticCounter: React.FC<KineticCounterProps> = ({
  target,
  decimals = 0,
  suffix = "",
  prefix = "",
}) => {
  const [value, setValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 1200;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // Smooth easeOutExpo curve
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setValue(target * eased);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(target);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};
