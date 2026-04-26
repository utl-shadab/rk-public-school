import Link from "next/link";
import { SchoolIcon } from "@/components/school/icon";
import type { SchoolDocument } from "@/services/site-content";

type DocumentTableProps = {
  documents: SchoolDocument[];
};

export function DocumentTable({ documents }: DocumentTableProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {documents.map((item) => (
        <article
          key={item.id}
          className="surface-card group flex flex-col justify-between rounded-[2rem] p-6 transition-all hover:bg-white hover:shadow-xl md:p-8"
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--brand)]/10 text-[var(--brand)] transition-transform group-hover:scale-110">
                <SchoolIcon name="document" className="h-6 w-6" />
              </div>
              {item.important && (
                <span className="inline-flex rounded-full bg-[var(--brand)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-white shadow-sm">
                  Priority
                </span>
              )}
            </div>
            
            <div>
              <h3 className="text-lg font-bold tracking-tight text-[var(--ink)] md:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                {item.summary}
              </p>
              
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-widest text-[var(--ink-soft)]/60">
                <span>Updated {item.updatedOn}</span>
                <span className="h-1 w-1 rounded-full bg-current" />
                <span>{item.classFilter === "all" ? "Open Access" : item.classFilter.toUpperCase().replace("-", " ")}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-6">
            <div className="text-[10px] font-black uppercase tracking-widest text-[var(--brand)]">
                PDF Document
            </div>
            <Link href={item.href} className="button-pill !h-12 !px-6 !text-xs font-bold">
              Download File
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
