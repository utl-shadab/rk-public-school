import Link from "next/link";
import { AnimatedReveal } from "@/components/animation/animated-reveal";

type Action = {
  href: string;
  label: string;
  secondary?: boolean;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: Action[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
}: PageHeroProps) {
  return (
    <section className="section-space">
      <div className="shell">
        <AnimatedReveal
          as="div"
          className="surface-card rounded-[2.2rem] px-6 py-10 md:px-10 md:py-14"
          mode="stagger"
          selector="[data-hero-item]"
          stagger={{ direction: "bottom", duration: 0.6, stagger: 0.08 }}
        >
          <span className="eyebrow" data-hero-item>
            {eyebrow}
          </span>
          <h1
            className="editorial-title mt-5 max-w-4xl text-5xl md:text-[4.4rem]"
            data-hero-item
          >
            {title}
          </h1>
          <p className="editorial-copy mt-5 max-w-2xl" data-hero-item>
            {description}
          </p>
          {actions ? (
            <div className="mt-7 flex flex-wrap gap-3" data-hero-item>
              {actions.map((action) =>
                action.href.startsWith("/") ? (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={action.secondary ? "button-pill-outline" : "button-pill"}
                  >
                    {action.label}
                  </Link>
                ) : (
                  <a
                    key={action.label}
                    href={action.href}
                    className={action.secondary ? "button-pill-outline" : "button-pill"}
                  >
                    {action.label}
                  </a>
                ),
              )}
            </div>
          ) : null}
        </AnimatedReveal>
      </div>
    </section>
  );
}
