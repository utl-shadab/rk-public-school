import { NoticeFeed } from "@/components/school/notice-feed";
import { PageHero } from "@/components/shared/page-hero";
import { SectionShell } from "@/components/shared/section-shell";
import { notices } from "@/services/site-content";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Notices",
  description:
    "Browse date-based school notices, operational updates, and important parent information in a lightweight notice board.",
  path: "/notices",
});

export default function NoticesPage() {
  return (
    <>
      <PageHero
        eyebrow="Notice board"
        title="School notices with dates, audience tags, and priority cues."
        description="The notice system is intentionally simple and server-rendered so families can identify updates fast, especially on mobile."
      />

      <SectionShell
        eyebrow="Latest notices"
        title="Recent updates"
      >
        <NoticeFeed notices={notices} />
      </SectionShell>
    </>
  );
}
