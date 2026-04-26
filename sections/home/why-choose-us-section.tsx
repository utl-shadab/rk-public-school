import { SectionShell } from "@/components/shared/section-shell";
import { whyChooseUs } from "@/services/site-content";

export function WhyChooseUsSection() {
  return (
    <SectionShell
      eyebrow="Why choose us"
      title="Everything here is designed to make the school choice feel clearer."
      description="The visual system stays calm and parent-first: rounded white cards, disciplined copy, one clear blue accent, and information grouped the way families actually scan it."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {whyChooseUs.map((item) => (
          <article
            key={item.title}
            className="surface-card rounded-[1.75rem] p-6"
          >
            <div className="grid h-12 w-12 place-items-center rounded-[1rem] bg-[var(--brand-soft)] text-lg font-semibold text-[var(--brand)]">
              {item.short}
            </div>
            <h3 className="mt-5 text-[1.45rem] font-semibold tracking-[-0.05em]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
