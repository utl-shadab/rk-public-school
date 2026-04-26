"use client";

import { staggerReveal, type StaggerOptions } from "@/animations/stagger";
import { fadeIn, type FadeOptions } from "@/animations/fade";
import { loadGsap, revealClip, type RevealOptions, revealPro } from "@/animations/reveal";

type ScrollOptions = {
  once?: boolean;
  start?: string;
};

export type SectionEnterOptions = {
  selector?: string;
  mode?: "reveal" | "stagger" | "fade" | "reveal-pro";
  reveal?: RevealOptions;
  stagger?: StaggerOptions;
  fade?: FadeOptions;
  scroll?: ScrollOptions;
};

/**
 * Enhanced section entrance animation using GSAP ScrollTrigger.
 * Provides smoother triggering and better synchronization with Lenis.
 */
export function sectionEnter(
  scope: HTMLElement,
  options: SectionEnterOptions = {},
) {
  let revertContext: () => void = () => undefined;
  let disposed = false;

  const setup = async () => {
    const { gsap } = await loadGsap();
    
    if (disposed) return;

    const ctx = gsap.context(() => {
      const selector = options.selector;
      const targets = selector
        ? Array.from(scope.querySelectorAll<HTMLElement>(selector))
        : [scope];

      if (!targets.length) return;

      // Initialize ScrollTrigger for the section
      gsap.from(targets, {
        scrollTrigger: {
          trigger: scope,
          start: options.scroll?.start ?? "top 88%",
          once: options.scroll?.once !== false,
          onEnter: () => {
            if (options.mode === "stagger") {
              void staggerReveal(targets, options.stagger);
            } else if (options.mode === "fade") {
              void fadeIn(targets, options.fade);
            } else if (options.mode === "reveal-pro") {
              void revealPro(targets, options.reveal);
            } else {
              void revealClip(
                targets.length === 1 ? targets[0] : targets,
                options.reveal,
              );
            }
          },
        },
      });
    }, scope);

    revertContext = () => ctx.revert();
  };

  void setup();

  return () => {
    disposed = true;
    revertContext();
  };
}
