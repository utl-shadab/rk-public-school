import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import {
  galleryCategories,
  getGalleryByCategory,
} from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

type GalleryCategoryPageProps = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return galleryCategories
    .filter((item) => item.slug !== "all")
    .map((item) => ({ category: item.slug }));
}

export async function generateMetadata({ params }: GalleryCategoryPageProps) {
  const { category } = await params;
  const categoryLabel =
    galleryCategories.find((item) => item.slug === category)?.label ?? "Gallery";

  return buildMetadata({
    title: `${categoryLabel} Gallery`,
    description: `Optimized ${categoryLabel.toLowerCase()} gallery items for R.K. Public School.`,
    path: `/gallery/${category}`,
  });
}

export default async function GalleryCategoryPage({
  params,
}: GalleryCategoryPageProps) {
  const { category } = await params;
  const active = galleryCategories.find((item) => item.slug === category);

  if (!active || category === "all") {
    notFound();
  }

  const items = getGalleryByCategory(category);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={`${active.label} gallery`}
        description="The category view keeps visual loading tighter and makes the gallery easier to scan on mobile."
      />

      <SectionShell eyebrow="Categories" title="Switch gallery category">
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((item) => (
            <Link
              key={item.slug}
              href={item.slug === "all" ? "/gallery" : `/gallery/${item.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-medium tracking-[-0.02em] ${
                item.slug === category
                  ? "bg-[var(--brand)] text-white"
                  : "border border-[var(--line)] bg-white/75 text-[var(--ink-soft)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Gallery items" title={`${active.label} visuals`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={item.title}
              className={`surface-card overflow-hidden rounded-[1.8rem] ${
                index % 3 === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={index % 3 === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="h-auto w-full"
              />
              <div className="p-5">
                <h2 className="text-lg font-semibold tracking-[-0.04em] text-[var(--ink)]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
