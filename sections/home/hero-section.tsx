import Image from "next/image";
import Link from "next/link";
import { AnimatedReveal } from "@/components/animation/animated-reveal";
import { Parallax } from "@/components/animation/parallax";

import { ProgressSvg } from "@/components/shared/progress-svg";

export interface HeroSectionProps {
  data: typeof import("./home-data").heroData;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="pt-0 pb-10">
      <div className="shell">
        <AnimatedReveal
          as="div"
          className="grid gap-6 lg:grid-cols-[minmax(0,1.14fr)_minmax(320px,0.86fr)]"
          mode="reveal-pro"
          selector=".surface-card, [data-hero-block]"
          reveal={{ duration: 1.4, distance: 30 }}
        >
          <div className="surface-card flex flex-col justify-start overflow-hidden rounded-[3rem] px-6 py-8 md:px-10 md:py-12">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)]/30 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[var(--brand)]" data-hero-block>
                {data.badge}
              </span>
              <h1 className="editorial-title mt-6 text-3xl font-semibold leading-[1.1] tracking-[-0.04em] md:text-[3rem]" data-hero-block>
                {data.title}
              </h1>
              <p className="editorial-copy mx-auto mt-5 max-w-2xl text-lg leading-relaxed" data-hero-block>
                {data.description}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4" data-hero-block>
                <Link href={data.cta.primary.href} className="button-pill !h-14 !px-10 text-base font-bold shadow-lg shadow-blue-500/20">
                  {data.cta.primary.label}
                </Link>
                <Link href={data.cta.secondary.href} className="button-pill-outline !h-14 !px-10 text-base font-bold">
                  {data.cta.secondary.label}
                </Link>
              </div>
            </div>
            
            <div className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
              <div className="hidden lg:flex lg:flex-col lg:justify-center lg:gap-4">
                {data.chips.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl bg-[var(--brand)]/30 p-4 font-semibold text-[var(--brand)] transition-all hover:translate-x-2"
                  >
                    <div className="h-2 w-2 shrink-0 rounded-full bg-current" />
                    <p className="text-sm tracking-tight">
                      {item}
                    </p>
                  </div>
                ))}
                
                {/* Social Proof / Trust Block */}
                <div className="mt-auto pt-8">
                  <div className="rounded-3xl bg-[var(--brand)]/5 p-6 border border-[var(--brand)]/10">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-[var(--brand-soft)] shadow-sm">
                          <Image 
                            src={`https://i.pravatar.cc/100?u=${i}`}
                            alt="Parent"
                            width={40}
                            height={40}
                            className="object-cover"
                          />
                        </div>
                      ))}
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[var(--brand)] text-[10px] font-bold text-white shadow-sm">
                        +500
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center gap-1 text-amber-500">
                        {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                      </div>
                      <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                        Trusted by 5,000+ Parents
                      </p>
                      <p className="text-xs text-[var(--ink-soft)]">
                        Certified academic excellence since 2011
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[2.8rem] bg-[var(--canvas-strong)] p-3" data-hero-block>
                <Parallax speed={-0.08} className="relative aspect-[16/9] overflow-hidden rounded-[2.5rem]">
                  <Image
                    src={data.images.main}
                    alt="School environment"
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </Parallax>
                <div className="soft-panel absolute right-6 top-6 max-w-[240px] rounded-2xl px-5 py-4 shadow-2xl backdrop-blur-xl">
                  <p className="text-xs font-bold text-[var(--brand)]">{data.testimonials[0].author}</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--ink)]">
                    "{data.testimonials[0].text}"
                  </p>
                </div>
                <div className="soft-panel absolute bottom-8 left-8 max-w-[280px] rounded-2xl px-5 py-4 shadow-2xl backdrop-blur-xl border border-white/50">
                  <p className="text-xs font-bold text-[var(--accent)]">{data.testimonials[1].author}</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--ink)]">
                    {data.testimonials[1].text}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="grid gap-6">
            <div className="surface-card flex flex-col justify-center rounded-[3rem] p-8 lg:p-10" data-hero-block>
              <span className="inline-flex items-center w-fit gap-2 rounded-full bg-[var(--accent)]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Our Programs
              </span>
              <h2 className="editorial-title mt-6 text-3xl font-semibold tracking-[-0.03em]">
                What we offer.
              </h2>
              <div className="mt-8 grid gap-4">
                {data.offers.map((offer) => (
                  <article key={offer.title} className="rounded-2xl bg-[var(--surface)] p-6 transition-all hover:shadow-xl hover:ring-1 hover:ring-[var(--brand)]/10">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--brand)]">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                      {offer.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <article className="surface-card flex flex-col justify-center overflow-hidden rounded-[3rem] p-8 md:p-10">
              <h3 className="text-center text-2xl font-bold tracking-tight text-[var(--ink)]">
                {data.howItWorks.title}
              </h3>
              <div className="mt-6 space-y-6">
                <ProgressSvg />
                <div className="text-center">
                  <h4 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                    {data.howItWorks.subtitle}
                  </h4>
                  <Link href={data.howItWorks.cta.href} className="button-pill-outline mt-6 !h-12 !px-8 text-sm font-bold">
                    {data.howItWorks.cta.label}
                  </Link>
                </div>
              </div>
            </article>
          </aside>
        </AnimatedReveal>
      </div>
    </section>
  );
}
