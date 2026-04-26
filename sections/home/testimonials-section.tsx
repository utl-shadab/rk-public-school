import { SectionShell } from "@/components/shared/section-shell";
import { testimonials } from "@/services/site-content";

export function TestimonialsSection() {
  return (
    <SectionShell
      eyebrow="Testimonials"
      title="Trust built through consistency, not slogans."
      description="Parents and students notice the basics done well: communication, discipline, teacher attention, and visible progress over time."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <blockquote
            key={item.name}
            className="surface-card rounded-[1.8rem] p-6"
          >
            <p className="text-sm leading-7 text-[var(--ink-soft)]">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-5">
              <p className="text-base font-semibold tracking-tight">
                {item.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--brand)]">
                {item.role}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </SectionShell>
  );
}
