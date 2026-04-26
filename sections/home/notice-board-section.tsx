import Link from "next/link";
import { NoticeFeed } from "@/components/school/notice-feed";
import { SectionShell } from "@/components/shared/section-shell";
import { notices } from "@/services/site-content";
import { AnimatedReveal } from "@/components/animation/animated-reveal";

export function NoticeBoardSection() {
  return (
    <SectionShell
      eyebrow="Real-time Updates"
      title="Never miss a milestone. Daily updates, simplified."
      description="Stay informed with our date-based notice system. We group academic, operational, and event alerts so you can find what matters in seconds."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <AnimatedReveal
          as="div"
          mode="reveal-pro"
          className="space-y-4"
        >
          <div className="max-h-[800px] overflow-auto scrollbar-hide">
            <NoticeFeed notices={notices} />
          </div>
        </AnimatedReveal>

        <aside className="relative lg:block">
          <div className="sticky top-40">
            <AnimatedReveal
              mode="reveal-pro"
              reveal={{ delay: 0.2 }}
            >
              <div className="surface-card group overflow-hidden rounded-[2.5rem] p-8 md:p-10">
                <div className="relative z-10">
                  <span className="inline-flex rounded-full bg-[var(--brand)]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[var(--brand)]">
                    Information Desk
                  </span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-[var(--ink)] md:text-3xl">
                    Dedicated Notice Channel
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                    Access our comprehensive archive of school circulars, holiday lists, and academic schedules designed for high-speed scanning.
                  </p>

                  <div className="mt-10 space-y-4">
                    <div className="flex items-center gap-4 rounded-2xl bg-[var(--canvas-strong)] p-4 transition-colors group-hover:bg-white group-hover:shadow-sm">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="text-xs font-bold text-[var(--ink)]">Daily Operational Alerts</span>
                    </div>
                    <div className="flex items-center gap-4 rounded-2xl bg-[var(--canvas-strong)] p-4 transition-colors group-hover:bg-white group-hover:shadow-sm">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-[var(--ink)]">Academic Circulars</span>
                    </div>
                  </div>

                  <Link href="/notices" className="button-pill mt-10 !h-14 !w-full text-base font-bold shadow-lg shadow-blue-500/10">
                    View Complete Archive
                  </Link>
                </div>

                {/* Abstract texture background */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[var(--brand)]/5 blur-3xl" />
              </div>
            </AnimatedReveal>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}
