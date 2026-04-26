import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { siteConfig } from "@/services/site-config";
import { admissionsChecklist, documents } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Admissions",
  description:
    "Explore eligibility, admission steps, required documents, and a UI-ready form for parents applying to R.K. Public School.",
  path: "/admissions",
});

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="A clear, parent-friendly admission journey."
        description="Every step is designed to reduce confusion: verify eligibility, keep documents ready, submit the form, and speak with our admissions team."
        actions={[
          { href: "#admission-form", label: "Start application" },
          { href: siteConfig.phoneHref, label: "Call admissions", secondary: true },
        ]}
      />

      <SectionShell
        eyebrow="Process"
        title="Four straightforward steps from enquiry to confirmation."
      >
        <div className="grid gap-4 md:grid-cols-4">
          {admissionsChecklist.map((item, index) => (
            <article
              key={item.title}
              className="surface-card rounded-[1.7rem] p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Step {index + 1}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Application"
        title="Online admission form"
        description="UI only for now, structured so an API or server action can be attached later without rebuilding the page."
      >
        <div className="split-grid" id="admission-form">
          <form className="surface-card rounded-[2rem] p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Student name", "Enter full name"],
                ["Parent name", "Enter parent/guardian name"],
                ["Phone number", "Enter contact number"],
                ["Email address", "Enter email"],
                ["Applying for class", "Nursery / KG / 1-12"],
                ["Previous school", "Optional"],
              ].map(([label, placeholder]) => (
                <label key={label} className="grid gap-2 text-sm font-medium">
                  {label}
                  <input
                    className="h-12 rounded-2xl border border-[var(--line)] bg-white/80 px-4 text-sm outline-none focus:border-[var(--brand)]"
                    placeholder={placeholder}
                  />
                </label>
              ))}
            </div>
            <label className="mt-4 grid gap-2 text-sm font-medium">
              Message
              <textarea
                className="min-h-32 rounded-[1.5rem] border border-[var(--line)] bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                placeholder="Share anything our admissions team should know."
              />
            </label>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--surface-deep)] px-6 text-sm font-semibold text-white"
              >
                Submit enquiry
              </button>
              <a
                href={siteConfig.whatsappHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--line)] px-6 text-sm font-semibold text-[var(--ink)]"
              >
                WhatsApp admissions
              </a>
            </div>
          </form>

          <aside className="grid gap-4">
            <div className="surface-card rounded-[1.8rem] p-6">
              <h3 className="text-lg font-semibold tracking-tight">
                Required documents
              </h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-[var(--ink-soft)]">
                <li>Birth certificate copy</li>
                <li>Passport-size photographs</li>
                <li>Previous class report card</li>
                <li>Transfer certificate if applicable</li>
                <li>Parent identity proof</li>
              </ul>
            </div>
            <div className="surface-card rounded-[1.8rem] p-6">
              <h3 className="text-lg font-semibold tracking-tight">
                Downloadable documents
              </h3>
              <div className="mt-4 grid gap-3">
                {documents.map((document) => (
                  <a
                    key={document.title}
                    href={document.href}
                    className="rounded-[1.2rem] border border-[var(--line)] bg-white/80 px-4 py-3"
                  >
                    <p className="text-sm font-semibold">{document.title}</p>
                    <p className="mt-1 text-xs text-[var(--ink-soft)]">
                      {document.summary}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </SectionShell>
    </>
  );
}
