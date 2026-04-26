import { ClassGrid } from "@/components/school/class-grid";
import { SectionShell } from "@/components/shared/section-shell";
import { classes } from "@/services/site-content";

export function ClassSystemSection() {
  return (
    <SectionShell
      eyebrow="Class structure"
      title="Every class has a proper digital section, not just a name in a brochure."
      description="From nursery to class 12, each class page includes overview, subjects, syllabus support, timetable, teacher reference, and grouped downloads."
    >
      <ClassGrid classes={classes} />
    </SectionShell>
  );
}
