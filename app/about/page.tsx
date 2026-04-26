import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import {
  leadershipPrinciples,
  schoolFacts,
  schoolStory,
  timeline,
} from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "About School",
  description:
    "Learn about R.K. Public School's vision, values, academic culture, and the environment that supports each learner from nursery to class 12.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the school"
        title="A calm, disciplined, child-centered learning environment."
        description="We combine academic rigor, close parent communication, and modern classroom practice so students grow with confidence, curiosity, and character."
      />

      <SectionShell
        eyebrow="Our story"
        title="Built for families who want trust, structure, and real progress."
        description={schoolStory}
      >
        <div className="split-grid">
          <div className="surface-card rounded-[2rem] p-6 md:p-8">
            <p className="text-base leading-8 text-[var(--ink-soft)] md:text-lg">
              R.K. Public School is designed to give families the clarity they
              expect from a serious institution and the warmth children need to
              flourish every day.
            </p>
          </div>
          <div className="grid gap-4">
            {schoolFacts.map((fact) => (
              <article
                key={fact.label}
                className="surface-card rounded-[1.6rem] p-5"
              >
                <p className="text-3xl font-semibold tracking-tight text-[var(--surface-deep)]">
                  {fact.value}
                </p>
                <p className="mt-2 text-sm text-[var(--ink-soft)]">
                  {fact.label}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Leadership principles"
        title="The culture we expect inside every classroom."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {leadershipPrinciples.map((item) => (
            <article
              key={item.title}
              className="surface-card rounded-[1.75rem] p-6"
            >
              <h3 className="text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Milestones"
        title="Steady growth with a clear academic focus."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {timeline.map((item) => (
            <article
              key={item.year}
              className="surface-card rounded-[1.6rem] p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {item.year}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
