"use client";

type GsapModule = typeof import("gsap");

export type RevealDirection = "top" | "bottom" | "left" | "right";

export type RevealOptions = {
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
  ease?: string;
  opacity?: number;
  distance?: number;
  mobileDistance?: number;
};

let gsapPromise: Promise<GsapModule> | null = null;

export function loadGsap() {
  if (!gsapPromise) {
    gsapPromise = import("gsap");
  }

  return gsapPromise;
}

function getAxis(direction: RevealDirection) {
  if (direction === "left" || direction === "right") {
    return "x";
  }

  return "y";
}

function getOffset(direction: RevealDirection, distance: number) {
  if (direction === "top" || direction === "left") {
    return -distance;
  }

  return distance;
}

function getClipPath(direction: RevealDirection, simplify: boolean) {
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

export async function revealClip(
  targets: Element | Element[],
  options: RevealOptions = {},
) {
  const { gsap } = await loadGsap();
  const targetList = Array.isArray(targets) ? targets : [targets];
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    gsap.set(targetList, { clearProps: "all", opacity: 1 });
    return;
  }

  const direction = options.direction ?? "bottom";
  const duration = options.duration ?? 0.7;
  const delay = options.delay ?? 0;
  const ease = options.ease ?? "power2.out";
  const axis = getAxis(direction);
  const distance = isMobile
    ? (options.mobileDistance ?? 10)
    : (options.distance ?? 18);
  const startOffset = getOffset(direction, distance);
  const fromVars =
    axis === "x"
      ? {
          x: startOffset,
          y: 0,
        }
      : {
          x: 0,
          y: startOffset,
        };

  gsap.fromTo(
    targetList,
    {
      clipPath: getClipPath(direction, isMobile),
      opacity: options.opacity ?? 0.001,
      willChange: "transform, opacity, clip-path",
      ...fromVars,
    },
    {
      clipPath: "inset(0 0 0 0)",
      opacity: 1,
      x: 0,
      y: 0,
      delay,
      duration: isMobile ? Math.min(duration, 0.52) : duration,
      ease,
      clearProps: "willChange",
      overwrite: "auto",
    },
  );
}

/**
 * Luxury reveal animation with scale and smooth translation.
 */
export async function revealPro(
  targets: Element | Element[],
  options: RevealOptions = {},
) {
  const { gsap } = await loadGsap();
  const targetList = Array.isArray(targets) ? targets : [targets];
  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  const duration = options.duration ?? 1.2;
  const delay = options.delay ?? 0;
  const distance = isMobile ? 30 : (options.distance ?? 60);

  gsap.fromTo(
    targetList,
    {
      y: distance,
      scale: 0.96,
      opacity: 0,
      willChange: "transform, opacity",
    },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration,
      delay,
      ease: "expo.out",
      stagger: 0.12,
      clearProps: "willChange",
      overwrite: "auto",
    },
  );
}

/**
 * High-end parallax effect for images and backgrounds.
 */
export async function applyParallax(
  target: Element,
  speed: number = 0.15,
) {
  const { gsap } = await loadGsap();
  
  gsap.to(target, {
    y: (index, target) => {
        const height = (target as HTMLElement).offsetHeight;
        return height * speed;
    },
    ease: "none",
    scrollTrigger: {
      trigger: target,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}
