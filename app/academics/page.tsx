import { ClassGrid } from "@/components/school/class-grid";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import {
  academicPrograms,
  assessmentPoints,
  cbseFramework,
  classes,
  examStructure,
  streams,
} from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Academics",
  description:
    "Explore the CBSE-aligned academic system, class-wise structure, streams, exam rhythm, and downloadable resources at R.K. Public School.",
  path: "/academics",
});

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic system"
        title="A complete academic structure from nursery to class 12."
        description="The academics section is designed like a real school interface: class-wise content, syllabus support, stream grouping, exam structure, and reusable document links."
      />

      <SectionShell
        eyebrow="Structure"
        title="The academic pathway is staged, documented, and easy to extend."
      >
        <div className="grid gap-4">
          {academicPrograms.map((program) => (
            <article key={program.title} className="surface-card rounded-[1.7rem] p-5 md:p-6">
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
                <div>
                  <p className="text-sm font-medium tracking-[-0.02em] text-[var(--brand)]">
                    {program.stage}
                  </p>
                  <h2 className="mt-2 text-[1.9rem] font-semibold tracking-[-0.05em] text-[var(--ink)]">
                    {program.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                    {program.description}
                  </p>
                </div>
                <ul className="grid gap-2">
                  {program.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-[1rem] border border-[var(--line)] bg-[var(--canvas-strong)] px-4 py-3 text-sm tracking-[-0.02em] text-[var(--ink-soft)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Class pages"
        title="Each class has its own reusable academic page."
        description="The system avoids repetitive one-off layouts. Every class page reuses the same structure for overview, subjects, teacher info, timetable, and downloads."
      >
        <ClassGrid classes={classes} />
      </SectionShell>

      <SectionShell
        eyebrow="CBSE framework"
        title="CBSE compliance is presented as a system, not a vague label."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {cbseFramework.map((item) => (
            <article key={item.title} className="surface-card rounded-[1.6rem] p-5">
              <h3 className="text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Senior secondary"
        title="Streams for classes 11 and 12 are grouped clearly."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {streams.map((stream) => (
            <article key={stream.name} className="surface-card rounded-[1.6rem] p-5">
              <h3 className="text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {stream.name}
              </h3>
              <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                {stream.description}
              </p>
              <ul className="mt-4 grid gap-2">
                {stream.subjects.map((subject) => (
                  <li
                    key={subject}
                    className="rounded-[1rem] border border-[var(--line)] bg-[var(--canvas-strong)] px-3 py-2 text-sm tracking-[-0.02em] text-[var(--ink-soft)]"
                  >
                    {subject}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Assessments"
        title="The exam and review structure stays visible for parents."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {assessmentPoints.concat(examStructure).map((item) => (
            <article key={item.title} className="surface-card rounded-[1.6rem] p-5">
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
