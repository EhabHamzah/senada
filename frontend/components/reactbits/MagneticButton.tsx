"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  /** 0-1, seberapa kuat tarikan magnet terhadap cursor */
  strength?: number;
  type?: "button" | "submit";
}

/**
 * Pola ReactBits "Magnetic Button": tombol bergeser sedikit ke arah
 * cursor saat di-hover, lalu spring-back ke posisi semula saat keluar.
 */
export function MagneticButton({
  children,
  onClick,
  className,
  strength = 0.35,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const button = ref.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={cn(
        "relative rounded-lg bg-copper px-8 py-3 font-body font-medium text-ink shadow-[0_0_25px_-5px_rgba(201,131,74,0.6)] transition-shadow hover:shadow-[0_0_35px_-3px_rgba(201,131,74,0.85)]",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
