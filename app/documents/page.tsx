import Link from "next/link";
import { DocumentTable } from "@/components/school/document-table";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { classFilters, getDocumentsByFilter } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Documents",
  description:
    "Access syllabus packs, holiday lists, admission documents, timetables, and circulars in a lightweight school document centre.",
  path: "/documents",
});

export default function DocumentsPage() {
  const documents = getDocumentsByFilter("all");

  return (
    <>
      <PageHero
        eyebrow="Document centre"
        title="School documents organized for quick parent access."
        description="The document system keeps downloads grouped by class relevance and category without relying on heavy previews or client-side filtering."
      />

      <SectionShell
        eyebrow="Filter by class"
        title="Open a class-specific document view when needed."
      >
        <div className="flex flex-wrap gap-2">
          {classFilters.map((filter) => (
            <Link
              key={filter.slug}
              href={filter.slug === "all" ? "/documents" : `/documents/${filter.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-medium tracking-[-0.02em] ${
                filter.slug === "all"
                  ? "bg-[var(--brand)] text-white"
                  : "border border-[var(--line)] bg-white/75 text-[var(--ink-soft)]"
              }`}
            >
              {filter.label}
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Downloads"
        title="All school documents"
      >
        <DocumentTable documents={documents} />
      </SectionShell>
    </>
  );
}
