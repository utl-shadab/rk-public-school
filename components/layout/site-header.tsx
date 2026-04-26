"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { megaMenuGroups, primaryNav, siteConfig } from "@/services/site-config";
import { Portal } from "@/components/shared/portal";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-[9999] bg-[rgba(235,230,222,0.9)] backdrop-blur-xl">
      <div className="border-b border-[var(--line)] bg-[var(--brand)] text-white">
        <div className="marquee shell py-2 text-xs font-medium tracking-[0.01em]">
          <div className="marquee-track">
            <span>Admissions Open 2026-27</span>
            <span>|</span>
            <span>{siteConfig.schoolName}</span>
            <span>|</span>
            <span>{siteConfig.address}</span>
            <span>|</span>
            <span>Call {siteConfig.phoneDisplay}</span>
            <span>|</span>
            <span>Admissions Open 2026-27</span>
            <span>|</span>
            <span>{siteConfig.schoolName}</span>
            <span>|</span>
            <span>{siteConfig.address}</span>
            <span>|</span>
            <span>Call {siteConfig.phoneDisplay}</span>
          </div>
        </div>
      </div>

      <div className="shell py-3">
        <div className="soft-panel flex min-h-18 items-center justify-between gap-4 rounded-[2rem] px-4 py-2 md:px-6">
          <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
            <Image
              src="/brand/rkps-logo.svg"
              alt={`${siteConfig.schoolName} logo`}
              width={48}
              height={48}
              priority
            />
            <div className="min-w-0 hidden sm:block">
              <p className="text-[0.75rem] font-medium tracking-[-0.02em] text-[var(--brand)]">
                {siteConfig.boardLabel}
              </p>
              <p className="truncate text-base font-semibold tracking-[-0.04em] text-[var(--ink)]">
                {siteConfig.schoolName}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium tracking-[-0.02em] text-[var(--ink-soft)] lg:flex">
            {primaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[var(--ink)]">
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setIsOpen((value) => !value)}
              className="rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-sm font-medium text-[var(--ink)]"
              aria-expanded={isOpen}
              aria-controls="mega-menu"
            >
              Explore menu
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.whatsappHref}
              className="hidden rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-sm font-medium tracking-[-0.02em] text-[var(--ink)] md:inline-flex"
            >
              WhatsApp
            </a>
            <a
              href={siteConfig.phoneHref}
              className="hidden rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-sm font-medium tracking-[-0.02em] text-[var(--ink)] sm:inline-flex"
            >
              Call
            </a>
            <Link href="/admissions" className="button-dark">
              Apply now
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/70 text-[var(--ink)] lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mega-menu"
            >
              <span className="sr-only">Toggle menu</span>
              <span className="grid gap-[4px]">
                <span className="h-[2px] w-5 rounded-full bg-current" />
                <span className="h-[2px] w-5 rounded-full bg-current" />
                <span className="h-[2px] w-5 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {isOpen ? (
        <Portal>
          <div
            id="mega-menu"
            className="fixed inset-0 z-[99999] overflow-x-hidden  bg-[rgba(235,230,222,0.96)] px-4 pb-8 pt-4 backdrop-blur-xl"
            style={{ top: "7.55rem" }}
          >
            <div className="shell">
              <div className="surface-card  rounded-2xl sm:rounded-[3rem] p-8 lg:p-16">
                <div className="mb-12 flex items-center justify-between gap-6 border-b border-[var(--line)] pb-4 sm:pb-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--brand)]">
                      School Navigation
                    </p>
                    <h2 className="mt-3 text-lg sm:text-2xl font-bold tracking-[-0.04em] text-[var(--ink)] md:text-5xl">
                      Everything you need in one place.
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-[var(--ink)] transition-transform hover:scale-110 active:scale-95"
                  >
                    <span className="sr-only">Close menu</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>

                <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {megaMenuGroups.map((group) => (
                    <section key={group.title} className="flex flex-col gap-6">
                      <h3 className="text-sm font-bold uppercase tracking-[0.05em] text-[var(--ink-soft)]/60">
                        {group.title}
                      </h3>
                      <div className="grid gap-4">
                        {group.links.map((link) => (
                          <Link
                            key={`${group.title}-${link.href}-${link.label}`}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="group flex items-center justify-between rounded-2xl border border-transparent bg-white/50 px-5 py-2 sm:py-4 text-base font-semibold tracking-[-0.02em] text-[var(--ink)] transition-all hover:border-[var(--line)] hover:bg-white hover:shadow-sm"
                          >
                            <span>{link.label}</span>
                            <span className="translate-x-[-4px] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-[var(--brand)] p-8 text-white md:p-10">
                  <div className="max-w-xl">
                    <h3 className="text-2xl font-bold tracking-[-0.03em] md:text-3xl">
                      Ready to join our community?
                    </h3>
                    <p className="mt-2 text-white/80">
                      Our admissions team is here to guide you through every step of the journey.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/admissions"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex h-12 items-center justify-center rounded-full text-[var(--brand)]! bg-white px-8 text-sm font-bold transition-all hover:bg-white/90 hover:shadow-lg active:scale-95"
                    >
                      Start admission process
                    </Link>
                    <a
                      href={siteConfig.whatsappHref}
                      className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95"
                    >
                      Talk to advisor
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Portal>
      ) : null}
    </header>
  );
}
