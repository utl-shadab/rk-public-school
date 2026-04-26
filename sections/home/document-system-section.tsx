import Link from "next/link";
import { DocumentTable } from "@/components/school/document-table";
import { SectionShell } from "@/components/shared/section-shell";
import { documents } from "@/services/site-content";

export function DocumentSystemSection() {
  return (
    <SectionShell
      eyebrow="Documents"
      title="A lightweight document system for syllabus packs, notices, and school forms."
      description="The document centre is intentionally simple: no heavy preview layers, just clear grouping, date visibility, and direct downloads."
    >
      <DocumentTable documents={documents.slice(0, 5)} />
      <div className="mt-6">
        <Link href="/documents" className="button-pill-outline !text-sm">
          Open document centre
        </Link>
      </div>
    </SectionShell>
  );
}
