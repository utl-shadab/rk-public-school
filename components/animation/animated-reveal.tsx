"use client";

import {
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import {
  sectionEnter,
  type SectionEnterOptions,
} from "@/animations/scroll";

type AnimatedRevealProps = SectionEnterOptions & {
  as?: "div" | "section" | "article" | "aside";
  children: ReactNode;
  className?: string;
};

export function AnimatedReveal({
  as,
  children,
  className,
  mode,
  selector,
  reveal,
  stagger,
  fade,
  scroll,
}: AnimatedRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    return sectionEnter(ref.current, {
      mode,
      selector,
      reveal,
      stagger,
      fade,
      scroll,
    });
  }, [fade, mode, reveal, scroll, selector, stagger]);

  if (as === "section") {
    return (
      <section ref={ref as never} className={className}>
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article ref={ref as never} className={className}>
        {children}
      </article>
    );
  }

  if (as === "aside") {
    return (
      <aside ref={ref as never} className={className}>
        {children}
      </aside>
    );
  }

  return (
    <div ref={ref as never} className={className}>
      {children}
    </div>
  );
}
