import Link from "next/link";
import { SectionShell } from "@/components/shared/section-shell";
import { siteConfig } from "@/services/site-config";

export function ContactCtaSection() {
  return (
    <SectionShell
      eyebrow="Contact CTA"
      title="Ready to explore the right school environment for your child?"
      description="Speak with our admissions team, plan a campus visit, or start the online application in a few taps."
    >
      <div className="surface-card rounded-[2rem] p-6 md:p-8">
        <div className="split-grid ">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-[var(--surface-deep)]">
              Start with the channel parents actually use.
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--ink-soft)] md:text-base">
              Call for quick answers, use WhatsApp for document sharing, or visit
              the contact page for map directions and a campus enquiry form.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="button-pill !h-14 !px-12 text-base font-bold shadow-lg shadow-blue-500/10"
            >
              Contact the school
            </Link>
            <a
              href={siteConfig.whatsappHref}
              className="button-pill !h-14 !px-12 text-base font-bold shadow-lg shadow-blue-500/10"
            >
              WhatsApp now
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
