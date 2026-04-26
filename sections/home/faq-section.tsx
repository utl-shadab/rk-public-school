import { FaqList } from "@/components/school/faq-list";
import { SectionShell } from "@/components/shared/section-shell";
import { faqItems } from "@/services/site-content";

export function FaqSection() {
  return (
    <SectionShell
      eyebrow="FAQ"
      title="Questions parents usually ask before making contact."
      description="The FAQ stays accessible, server-rendered, and intentionally calm so families can resolve common questions without extra friction."
    >
      <FaqList items={faqItems} />
    </SectionShell>
  );
}
