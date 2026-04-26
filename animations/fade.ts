"use client";

import { loadGsap } from "@/animations/reveal";

export type FadeOptions = {
  delay?: number;
  duration?: number;
  y?: number;
  ease?: string;
};

export async function fadeIn(
  targets: Element | Element[],
  options: FadeOptions = {},
) {
  const { gsap } = await loadGsap();
  const targetList = Array.isArray(targets) ? targets : [targets];
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    gsap.set(targetList, { clearProps: "all", opacity: 1 });
    return;
  }

  gsap.fromTo(
    targetList,
    {
      opacity: 0.001,
      y: options.y ?? 10,
      willChange: "transform, opacity",
    },
    {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 0.45,
      delay: options.delay ?? 0,
      ease: options.ease ?? "power2.out",
      clearProps: "willChange",
      overwrite: "auto",
    },
  );
}
