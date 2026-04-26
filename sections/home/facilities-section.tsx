import { SchoolIcon } from "@/components/school/icon";
import { SectionShell } from "@/components/shared/section-shell";
import { facilities } from "@/services/site-content";

export function FacilitiesSection() {
  return (
    <SectionShell
      eyebrow="Facilities"
      title="Facilities are presented with structure, not visual noise."
      description="The facilities system stays icon-led and lightweight so parents can scan school operations quickly without waiting on heavy media."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {facilities.map((facility) => (
          <article
            key={facility.title}
            className="surface-card rounded-[1.8rem] p-5"
          >
            <div className="grid h-12 w-12 place-items-center rounded-[1rem] bg-[var(--brand-soft)] text-[var(--brand)]">
              <SchoolIcon name={facility.icon as never} className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
              {facility.title}
            </h3>
            <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
              {facility.description}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
