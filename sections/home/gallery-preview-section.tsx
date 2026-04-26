import Image from "next/image";
import Link from "next/link";
import { SectionShell } from "@/components/shared/section-shell";
import { galleryItems } from "@/services/site-content";
import { AnimatedReveal } from "@/components/animation/animated-reveal";

export function GalleryPreviewSection() {
  const images = [
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=2071&auto=format&fit=crop&fm=webp",
      "https://images.unsplash.com/photo-1523050337442-618b67f42955?q=80&w=2070&auto=format&fit=crop&fm=webp",
      "https://images.unsplash.com/photo-1577891729319-f28b3c14a533?q=80&w=2070&auto=format&fit=crop&fm=webp",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop&fm=webp",
  ];

  return (
    <SectionShell
      eyebrow="Visual Storytelling"
      title="A glimpse into daily life at R.K. Public School."
      description="Beyond textbooks, our campus is alive with discovery, collaboration, and moments of joy capture in every corner."
    >
      <div className="space-y-12">
        <AnimatedReveal
          as="div"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          mode="reveal-pro"
        >
          {galleryItems.slice(0, 4).map((item, index) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-[2.5rem] bg-[var(--canvas-strong)] transition-all hover:shadow-2xl ${
                index === 0 ? "lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/3] lg:aspect-square"
              } ${index === 3 ? "lg:col-span-2 aspect-[16/9] lg:aspect-auto" : ""}`}
            >
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={images[index]}
                  alt={item.alt}
                  fill
                  sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Skeleton/Placeholder effect layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                  <div className="translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                    <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                        {item.category}
                    </span>
                    <h3 className="mt-4 text-xl font-bold tracking-tight md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-200 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </AnimatedReveal>

        <div className="flex justify-center">
            <Link
                href="/gallery"
                className="button-pill !h-14 !px-12 text-base font-bold shadow-lg shadow-blue-500/10"
            >
                Enter Virtual Gallery
            </Link>
        </div>
      </div>
    </SectionShell>
  );
}
