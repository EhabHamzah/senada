"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

/**
 * Pola ReactBits "Animated Counter": angka mulai dari 0 dan naik ke
 * nilai asli begitu section masuk viewport, sekali saja (once: true)
 * supaya tidak berulang tiap kali user scroll bolak-balik.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  duration = 1.5,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}
