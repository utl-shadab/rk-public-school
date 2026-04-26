import Link from "next/link";
import { megaMenuGroups, siteConfig } from "@/services/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-white/50">
      <div className="shell grid gap-8 py-10 md:grid-cols-[1fr_1.3fr_0.9fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight text-[var(--surface-deep)]">
            {siteConfig.schoolName}
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-[var(--ink-soft)]">
            Trusted schooling from nursery to class 12 with disciplined
            academics, caring teachers, and a mobile-first admissions journey
            for families.
          </p>
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            Since {siteConfig.sinceYear}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            Explore
          </p>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {megaMenuGroups.map((group) => (
              <nav key={group.title} className="grid gap-2 text-sm text-[var(--ink-soft)]">
                <p className="font-semibold text-[var(--ink)]">{group.title}</p>
                {group.links.map((item) => (
                  <Link key={`${group.title}-${item.href}-${item.label}`} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            Contact
          </p>
          <div className="mt-4 grid gap-3 text-sm text-[var(--ink-soft)]">
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            <a href={siteConfig.emailHref}>{siteConfig.email}</a>
            <p>{siteConfig.address}</p>
            <a href={siteConfig.whatsappHref}>WhatsApp enquiry</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
