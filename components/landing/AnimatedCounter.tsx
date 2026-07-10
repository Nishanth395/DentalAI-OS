"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hasStarted, setHasStarted] = useState(false);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
      const startTime = performance.now();
      const step = (currentTime: number) => {
        const elapsed = (currentTime - startTime) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * end;
        setDisplay(
          decimals > 0
            ? current.toFixed(decimals)
            : Math.floor(current).toLocaleString()
        );
        if (progress < 1) requestAnimationFrame(step);
        else setDisplay(decimals > 0 ? end.toFixed(decimals) : end.toLocaleString());
      };
      requestAnimationFrame(step);
    }
  }, [isInView, hasStarted, end, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}
