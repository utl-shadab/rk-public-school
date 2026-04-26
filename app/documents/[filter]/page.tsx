import Link from "next/link";
import { notFound } from "next/navigation";
import { DocumentTable } from "@/components/school/document-table";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import {
  classFilters,
  getDocumentsByFilter,
} from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

type DocumentFilterPageProps = {
  params: Promise<{ filter: string }>;
};

export async function generateStaticParams() {
  return classFilters
    .filter((item) => item.slug !== "all")
    .map((item) => ({ filter: item.slug }));
}

export async function generateMetadata({ params }: DocumentFilterPageProps) {
  const { filter } = await params;
  const label = classFilters.find((item) => item.slug === filter)?.label ?? "Documents";

  return buildMetadata({
    title: `${label} Documents`,
    description: `Filtered school documents for ${label} including syllabus, circulars, notices, and timetables.`,
    path: `/documents/${filter}`,
  });
}

export default async function DocumentFilterPage({
  params,
}: DocumentFilterPageProps) {
  const { filter } = await params;
  const activeFilter = classFilters.find((item) => item.slug === filter);

  if (!activeFilter || filter === "all") {
    notFound();
  }

  const documents = getDocumentsByFilter(filter);

  return (
    <>
      <PageHero
        eyebrow="Document centre"
        title={`${activeFilter.label} downloads`}
        description="This filtered view keeps class-relevant documents visible without requiring client-side search or filter state."
      />

      <SectionShell
        eyebrow="Filter by class"
        title="Switch to another class view"
      >
        <div className="flex flex-wrap gap-2">
          {classFilters.map((item) => (
            <Link
              key={item.slug}
              href={item.slug === "all" ? "/documents" : `/documents/${item.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-medium tracking-[-0.02em] ${
                item.slug === filter
                  ? "bg-[var(--brand)] text-white"
                  : "border border-[var(--line)] bg-white/75 text-[var(--ink-soft)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Downloads" title={`${activeFilter.label} documents`}>
        <DocumentTable documents={documents} />
      </SectionShell>
    </>
  );
}
