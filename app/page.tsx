import {
  AboutPreviewSection,
  AcademicsOverviewSection,
  ClassSystemSection,
  ContactCtaSection,
  DocumentSystemSection,
  FaqSection,
  FacilitiesSection,
  GalleryPreviewSection,
  HeroSection,
  NoticeBoardSection,
  ParentDeskSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from "@/sections/home";
import { buildMetadata } from "@/utils/metadata";
import { heroData } from "@/sections/home/home-data";

export const metadata = buildMetadata({
  title: "Home",
  description:
    "A premium, mobile-first school website designed to build trust, increase admissions, and help parents quickly find what matters.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection data={heroData} />
      <AboutPreviewSection />
      <WhyChooseUsSection />
      <AcademicsOverviewSection />
      <ClassSystemSection />
      <ParentDeskSection />
      <FacilitiesSection />
      <DocumentSystemSection />
      <GalleryPreviewSection />
      <TestimonialsSection />
      <NoticeBoardSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
