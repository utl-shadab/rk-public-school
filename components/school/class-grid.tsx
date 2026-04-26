import Link from "next/link";
import type { SchoolClass } from "@/services/site-content";

type ClassGridProps = {
  classes: SchoolClass[];
};

export function ClassGrid({ classes }: ClassGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {classes.map((item) => (
        <article key={item.slug} className="surface-card rounded-[1.5rem] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-[-0.01em] text-[var(--brand)]">
                {item.stage.replace("-", " ")}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {item.label}
              </h3>
            </div>
            {item.streams ? (
              <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[0.7rem] font-medium text-[var(--brand)]">
                Streams
              </span>
            ) : null}
          </div>
          <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
            {item.overview}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.subjects.slice(0, 3).map((subject) => (
              <span
                key={subject}
                className="rounded-full border border-[var(--line)] bg-[var(--canvas-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)]"
              >
                {subject}
              </span>
            ))}
          </div>
          <Link
            href={`/academics/${item.slug}`}
            className="button-pill-outline mt-5 !min-h-10 !text-sm"
          >
            Open class page
          </Link>
        </article>
      ))}
    </div>
  );
}
