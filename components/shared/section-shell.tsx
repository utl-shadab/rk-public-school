import { AnimatedReveal } from "@/components/animation/animated-reveal";

type SectionShellProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function SectionShell({
  eyebrow,
  title,
  description,
  children,
}: SectionShellProps) {
  return (
    <section className="section-space">
      <div className="shell">
        <AnimatedReveal
          as="div"
          className="mb-8 max-w-4xl"
          mode="reveal-pro"
          selector="[data-section-lead]"
          reveal={{ duration: 1.2, distance: 30 }}
        >
          <span className="eyebrow" data-section-lead>
            {eyebrow}
          </span>
          <h2
            className="editorial-title mt-5 text-4xl md:text-[3.55rem]"
            data-section-lead
          >
            {title}
          </h2>
          {description ? (
            <p className="editorial-copy mt-4 max-w-3xl" data-section-lead>
              {description}
            </p>
          ) : null}
        </AnimatedReveal>
        <AnimatedReveal
          as="div"
          mode="reveal-pro"
          selector=".surface-card, [data-reveal-item]"
          reveal={{ duration: 1.3, distance: 40 }}
        >
          {children}
        </AnimatedReveal>
      </div>
    </section>
  );
}
