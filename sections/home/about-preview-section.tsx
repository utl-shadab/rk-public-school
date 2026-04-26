import Link from "next/link";
import { SectionShell } from "@/components/shared/section-shell";
import { schoolFacts, schoolStory } from "@/services/site-content";

export function AboutPreviewSection() {
  return (
    <SectionShell
      eyebrow="About preview"
      title="A school experience designed around clarity, discipline, and warmth."
      description={schoolStory}
    >
      <div className="split-grid">
        <div className="surface-card rounded-[2rem] p-6 md:p-8">
          <p className="text-base leading-8 text-[var(--ink-soft)] md:text-lg">
            Families choose us when they want a school that feels stable,
            future-facing, and genuinely attentive to each child&apos;s progress.
          </p>
          <Link
            href="/about"
            className="mt-6 button-pill !h-14 !px-10 text-base font-bold shadow-lg shadow-blue-500/20"
          >
            Learn about the school
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
          {schoolFacts.map((fact) => (
            <article
              key={fact.label}
              className="surface-card rounded-[1.7rem] p-5"
            >
              <p className="text-3xl font-semibold tracking-tight text-[var(--surface-deep)]">
                {fact.value}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">{fact.label}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
