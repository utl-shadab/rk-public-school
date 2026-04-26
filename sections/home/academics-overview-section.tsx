import Link from "next/link";
import { SectionShell } from "@/components/shared/section-shell";
import { academicPrograms, streams } from "@/services/site-content";
import { AnimatedReveal } from "@/components/animation/animated-reveal";

export function AcademicsOverviewSection() {
  return (
    <SectionShell
      eyebrow="Academic Excellence"
      title="A structured pathway from foundational discovery to specialization."
      description="Mapped to CBSE standards, our curriculum ensures cognitive growth, subject mastery, and clear transitions at every milestone."
    >
      <div className="space-y-12">
        <AnimatedReveal
          as="div"
          className="grid gap-6 md:grid-cols-2"
          mode="reveal-pro"
        >
          {academicPrograms.map((program, index) => (
            <article
              key={program.title}
              className={`surface-card group overflow-hidden rounded-[2.5rem] p-8 md:p-10 transition-all hover:bg-white hover:shadow-2xl ${index === academicPrograms.length - 1 ? "md:col-span-2" : ""
                }`}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-full bg-[var(--brand)]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[var(--brand)]">
                    {program.stage}
                  </span>
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--brand)]/5 text-[var(--brand)]">
                    {index === 0 ? "🌱" : index === 1 ? "📘" : "🎯"}
                  </div>
                </div>

                <h3 className="mt-8 text-2xl font-bold tracking-tight text-[var(--ink)] md:text-3xl">
                  {program.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)] md:text-base">
                  {program.description}
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                  {program.points.map((point) => (
                    <div
                      key={point}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--canvas-strong)] px-4 py-3 text-xs font-bold text-[var(--ink)] transition-colors group-hover:bg-white group-hover:shadow-sm"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </AnimatedReveal>

        <div className="pt-12 border-t border-[var(--line)]">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">Senior Specialization</span>
              <h3 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ink)]">Senior Secondary Streams</h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                Preparing students for higher education with specialized academic tracks and board exam rigor.
              </p>
            </div>
            <Link href="/academics" className="button-pill !h-14 !px-10 text-base font-bold shadow-lg shadow-blue-500/20">
              Explore All Streams
            </Link>
          </div>

          <AnimatedReveal
            as="div"
            className="mt-12 grid gap-6 md:grid-cols-3"
            mode="reveal-pro"
            reveal={{ delay: 0.2 }}
          >
            {streams.map((stream) => (
              <article
                key={stream.name}
                className="surface-card relative overflow-hidden rounded-[2rem] p-8 transition-transform hover:-translate-y-2"
              >
                <div className="absolute right-0 top-0 p-6 opacity-10">
                  <div className="text-4xl font-black">{stream.name[0]}</div>
                </div>
                <h4 className="text-xl font-bold tracking-tight text-[var(--brand)]">
                  {stream.name}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {stream.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {stream.subjects.map((subject) => (
                    <span key={subject} className="rounded-lg bg-[var(--canvas-strong)] px-2.5 py-1.5 text-[10px] font-bold text-[var(--ink-soft)]">
                      {subject}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </AnimatedReveal>
        </div>
      </div>
    </SectionShell>
  );
}
