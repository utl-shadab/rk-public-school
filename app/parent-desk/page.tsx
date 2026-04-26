import Link from "next/link";
import { FaqList } from "@/components/school/faq-list";
import { SchoolIcon } from "@/components/school/icon";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { faqItems, parentDesk } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Parent Desk",
  description:
    "Parent-facing school operations including timings, rules, transport guidance, fee-related information, and communication channels.",
  path: "/parent-desk",
});

export default function ParentDeskPage() {
  const panels = [
    { title: "School timings", icon: "clock", items: parentDesk.timings },
    { title: "Rules and guidelines", icon: "notice", items: parentDesk.guidelines },
    { title: "Transport information", icon: "bus", items: parentDesk.transport },
    { title: "Fee-related info", icon: "document", items: parentDesk.feeInfo },
  ] as const;

  return (
    <>
      <PageHero
        eyebrow="Parent desk"
        title="Everything a parent needs for school operations, in one place."
        description="This page is designed for clarity over decoration: timings, rules, transport, fee guidance, and school communication grouped into a calm interface."
        actions={[
          { href: "/documents", label: "Open documents" },
          { href: "/contact", label: "Contact school", secondary: true },
        ]}
      />

      <SectionShell
        eyebrow="Operations"
        title="Parent information grouped by real school needs."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {panels.map((panel) => (
            <article key={panel.title} className="surface-card rounded-[1.7rem] p-5">
              <div className="grid h-11 w-11 place-items-center rounded-[1rem] bg-[var(--brand-soft)] text-[var(--brand)]">
                <SchoolIcon name={panel.icon} className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {panel.title}
              </h2>
              <ul className="mt-3 grid gap-2">
                {panel.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[1rem] border border-[var(--line)] bg-[var(--canvas-strong)] px-3 py-2 text-sm leading-6 tracking-[-0.02em] text-[var(--ink-soft)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Communication"
        title="Parent communication stays linked to action."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {parentDesk.communicationChannels.map((channel) => (
            <Link
              key={channel.title}
              href={channel.href}
              className="surface-card rounded-[1.6rem] p-5"
            >
              <h3 className="text-lg font-semibold tracking-[-0.03em] text-[var(--ink)]">
                {channel.title}
              </h3>
              <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                {channel.description}
              </p>
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="FAQ" title="Parent FAQ">
        <FaqList items={faqItems} />
      </SectionShell>
    </>
  );
}
