import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { siteConfig } from "@/services/site-config";
import { contactDetails } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact R.K. Public School through phone, WhatsApp, campus visit, or a quick parent enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach the school in the way parents actually prefer."
        description="Call directly, message on WhatsApp, visit the campus, or send a quick enquiry. The experience is optimized for mobile first."
        actions={[
          { href: siteConfig.phoneHref, label: "Call now" },
          { href: siteConfig.whatsappHref, label: "WhatsApp", secondary: true },
        ]}
      />

      <SectionShell
        eyebrow="Contact details"
        title="Admissions help, campus location, and parent support."
      >
        <div className="split-grid">
          <div className="grid gap-4">
            {contactDetails.map((item) => (
              <article
                key={item.title}
                className="surface-card rounded-[1.8rem] p-6"
              >
                <h2 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                  {item.value}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-4">
            <div className="surface-card overflow-hidden rounded-[1.8rem]">
              <iframe
                title="R.K. Public School location map"
                src={`https://www.google.com/maps?q=${siteConfig.mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0"
              />
            </div>
            <form className="surface-card rounded-[1.8rem] p-6">
              <h2 className="text-lg font-semibold tracking-tight">
                Quick enquiry
              </h2>
              <div className="mt-4 grid gap-3">
                <input
                  className="h-12 rounded-2xl border border-[var(--line)] bg-white/80 px-4 text-sm outline-none focus:border-[var(--brand)]"
                  placeholder="Parent name"
                />
                <input
                  className="h-12 rounded-2xl border border-[var(--line)] bg-white/80 px-4 text-sm outline-none focus:border-[var(--brand)]"
                  placeholder="Phone number"
                />
                <textarea
                  className="min-h-28 rounded-[1.4rem] border border-[var(--line)] bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                  placeholder="What would you like to know?"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand)] px-6 text-sm font-semibold text-white"
                >
                  Send enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
