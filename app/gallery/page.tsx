import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import {
  galleryCategories,
  getGalleryByCategory,
} from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Preview campus life, classrooms, activities, and school events through an optimized, lightweight gallery.",
  path: "/gallery",
});

export default function GalleryPage() {
  const featured = getGalleryByCategory("all").slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Category-based gallery views without loading everything at once."
        description="The gallery system uses lightweight SVG visuals, stable image sizing, and server-rendered category routes so the page stays fast."
      />

      <SectionShell
        eyebrow="Categories"
        title="Browse by campus, events, or activities."
      >
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((category) => (
            <Link
              key={category.slug}
              href={category.slug === "all" ? "/gallery" : `/gallery/${category.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-medium tracking-[-0.02em] ${
                category.slug === "all"
                  ? "bg-[var(--brand)] text-white"
                  : "border border-[var(--line)] bg-white/75 text-[var(--ink-soft)]"
              }`}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Featured"
        title="Fast-loading visuals with zero layout shift."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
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
                <h2 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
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
