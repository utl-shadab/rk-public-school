import Link from "next/link";
import { siteConfig } from "@/services/site-config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden">
      <div className="shell">
        <div className="soft-panel flex items-center justify-between rounded-full px-3 py-3">
          <div className="min-w-0 pl-2">
            <p className="text-xs font-medium tracking-[-0.01em] text-[var(--brand)]">
              Admissions open
            </p>
            <p className="truncate text-sm font-semibold text-[var(--ink)]">
              Book a campus visit today
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={siteConfig.whatsappHref}
              className="button-pill-outline !min-h-10 !px-3 !py-2.5 !text-sm"
            >
              WhatsApp
            </a>
            <Link href="/admissions" className="button-pill !min-h-10 !px-4 !py-2.5 !text-sm">
              Apply now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
