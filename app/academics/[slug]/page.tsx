import { notFound } from "next/navigation";
import { TimetableGrid } from "@/components/school/timetable-grid";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { classes, getClassBySlug } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

type ClassPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return classes.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ClassPageProps) {
  const { slug } = await params;
  const schoolClass = getClassBySlug(slug);

  if (!schoolClass) {
    return buildMetadata({
      title: "Class not found",
      description: "Class content was not found.",
      path: "/academics",
    });
  }

  return buildMetadata({
    title: schoolClass.label,
    description: `${schoolClass.label} academic overview, subjects, timetable, syllabus summary, and downloads at R.K. Public School.`,
    path: `/academics/${schoolClass.slug}`,
  });
}

export default async function ClassPage({ params }: ClassPageProps) {
  const { slug } = await params;
  const schoolClass = getClassBySlug(slug);

  if (!schoolClass) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={schoolClass.stage.replace("-", " ")}
        title={`${schoolClass.label} academic section`}
        description={schoolClass.overview}
        actions={[
          { href: "/documents", label: "Open documents" },
          { href: "/admissions", label: "Admission help", secondary: true },
        ]}
      />

      <SectionShell
        eyebrow="Subjects"
        title="Subjects and syllabus direction"
        description={schoolClass.syllabusSummary}
      >
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-3 md:grid-cols-2">
            {schoolClass.subjects.map((subject) => (
              <article
                key={subject}
                className="surface-card rounded-[1.3rem] px-4 py-4 text-sm font-medium tracking-[-0.02em] text-[var(--ink)]"
              >
                {subject}
              </article>
            ))}
          </div>
          <aside className="surface-card rounded-[1.5rem] p-5">
            <h3 className="text-lg font-semibold tracking-[-0.04em] text-[var(--ink)]">
              Teacher reference
            </h3>
            <p className="mt-3 text-base font-medium tracking-[-0.02em] text-[var(--ink)]">
              {schoolClass.teacher?.name}
            </p>
            <p className="mt-1 text-sm tracking-[-0.02em] text-[var(--ink-soft)]">
              {schoolClass.teacher?.role}
            </p>
            {schoolClass.streams ? (
              <div className="mt-4">
                <p className="text-sm font-medium tracking-[-0.02em] text-[var(--brand)]">
                  Available streams
                </p>
                <p className="mt-2 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                  {schoolClass.streams.join(" • ")}
                </p>
              </div>
            ) : null}
          </aside>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Timetable"
        title="Static timetable preview"
        description="The timetable module is intentionally static and lightweight here, ready for API-backed updates later."
      >
        <TimetableGrid items={schoolClass.timetable} />
      </SectionShell>

      <SectionShell
        eyebrow="Downloads"
        title="Class-wise downloads"
      >
        <div className="grid gap-3 md:grid-cols-3">
          {schoolClass.downloads.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="surface-card rounded-[1.4rem] p-5"
            >
              <p className="text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
                {item.title}
              </p>
              <p className="mt-2 text-sm tracking-[-0.02em] text-[var(--brand)]">
                {item.category}
              </p>
            </a>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
