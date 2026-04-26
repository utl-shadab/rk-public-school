"use client";

import { loadGsap, type RevealDirection } from "@/animations/reveal";

export type StaggerOptions = {
  delay?: number;
  duration?: number;
  stagger?: number;
  direction?: RevealDirection;
  ease?: string;
  distance?: number;
};

function getStaggerClip(direction: RevealDirection, simplify: boolean) {
  if (simplify) {
    return "inset(0 0 0 0)";
  }

  switch (direction) {
    case "top":
      return "inset(100% 0 0 0)";
    case "left":
      return "inset(0 100% 0 0)";
    case "right":
      return "inset(0 0 0 100%)";
    case "bottom":
    default:
      return "inset(0 0 100% 0)";
  }
}

export async function staggerReveal(
  targets: Element[],
  options: StaggerOptions = {},
) {
  const { gsap } = await loadGsap();
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  if (!targets.length) {
    return;
  }

  if (prefersReducedMotion) {
    gsap.set(targets, { clearProps: "all", opacity: 1 });
    return;
  }

  const direction = options.direction ?? "bottom";
  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const baseDistance = isMobile ? 8 : (options.distance ?? 16);
  const signedDistance =
    direction === "top" || direction === "left" ? -baseDistance : baseDistance;

  gsap.fromTo(
    targets,
    {
      clipPath: getStaggerClip(direction, isMobile),
      opacity: 0.001,
      x: axis === "x" ? signedDistance : 0,
      y: axis === "y" ? signedDistance : 0,
      willChange: "transform, opacity, clip-path",
    },
    {
      clipPath: "inset(0 0 0 0)",
      opacity: 1,
      x: 0,
      y: 0,
      delay: options.delay ?? 0,
      duration: isMobile ? Math.min(options.duration ?? 0.62, 0.48) : (options.duration ?? 0.62),
      ease: options.ease ?? "power2.out",
      stagger: options.stagger ?? 0.08,
      clearProps: "willChange",
      overwrite: "auto",
    },
  );
}
