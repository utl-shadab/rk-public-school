"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { applyParallax } from "@/animations/reveal";

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

/**
 * Parallax component applies a smooth scroll-driven translation to its children.
 * Ideal for depth effects in hero sections and image galleries.
 */
export function Parallax({ children, speed = 0.15, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      void applyParallax(ref.current, speed);
    }
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
