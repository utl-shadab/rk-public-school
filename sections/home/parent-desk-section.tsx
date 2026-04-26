import Link from "next/link";
import { SchoolIcon } from "@/components/school/icon";
import { SectionShell } from "@/components/shared/section-shell";
import { parentDesk } from "@/services/site-content";
import { AnimatedReveal } from "@/components/animation/animated-reveal";

export function ParentDeskSection() {
  const cards = [
    { title: "School Timings", icon: "clock", items: parentDesk.timings, color: "var(--brand)" },
    { title: "Guidelines", icon: "notice", items: parentDesk.guidelines, color: "var(--accent)" },
    { title: "Transport", icon: "bus", items: parentDesk.transport, color: "#10b981" },
    { title: "Fee Guidance", icon: "document", items: parentDesk.feeInfo, color: "#f59e0b" },
  ] as const;

  return (
    <SectionShell
      eyebrow="Parent Experience"
      title="Clear everyday communication, simplified for modern parents."
      description="We remove the friction from school operations. Access timings, transport, rules, and circulars in one focused dashboard."
    >
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <AnimatedReveal
          as="div"
          className="grid gap-6 md:grid-cols-2"
          mode="reveal-pro"
        >
          {cards.map((card) => (
            <article key={card.title} className="surface-card group relative overflow-hidden rounded-[2.5rem] p-8 md:p-10 transition-all hover:bg-white hover:shadow-2xl">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${card.color}15`, color: card.color }}
              >
                <SchoolIcon name={card.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-8 text-2xl font-bold tracking-tight text-[var(--ink)]">
                {card.title}
              </h3>

              <ul className="mt-6 flex flex-col gap-3">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-[var(--canvas-strong)] p-4 text-sm leading-relaxed text-[var(--ink-soft)] transition-colors group-hover:bg-white group-hover:shadow-sm"
                  >
                    <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </AnimatedReveal>

        <aside className="relative">
          <AnimatedReveal
            mode="reveal-pro"
            reveal={{ delay: 0.3 }}
            className="sticky top-24"
          >
            <div className="surface-card overflow-hidden rounded-[2.5rem] bg-[var(--brand)] p-8 text-white md:p-10">
              <div className="relative z-10">
                <h3 className="text-2xl text-black! font-bold tracking-tight">
                  Support Hub
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--brand)]">
                  Quick access to circulars, documents, and school support channels.
                </p>

                <div className="mt-10 grid gap-4">
                  {parentDesk.communicationChannels.map((channel) => (
                    <Link
                      key={channel.title}
                      href={channel.href}
                      className="group flex flex-col rounded-2xl bg-white/10 p-5 backdrop-blur-md transition-all hover:bg-white hover:text-[var(--brand)]"
                    >
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand)] group-hover:text-[var(--brand)]/50">
                        Access
                      </span>
                      <span className="mt-1 text-base font-bold">
                        {channel.title}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--brand)]/80 group-hover:text-[var(--ink-soft)]">
                        {channel.description}
                      </p>
                    </Link>
                  ))}
                </div>

                <Link href="/contact" className="button-pill !h-14 !px-10 text-base font-bold shadow-lg shadow-blue-500/20 mt-8">
                  Contact School Office
                </Link>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            </div>
          </AnimatedReveal>
        </aside>
      </div>
    </SectionShell>
  );
}
