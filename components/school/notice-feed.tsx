import { isNoticeNew, type SchoolNotice } from "@/services/site-content";

type NoticeFeedProps = {
  notices: SchoolNotice[];
};

export function NoticeFeed({ notices }: NoticeFeedProps) {
  return (
    <div className="grid gap-3">
      {notices.map((notice) => (
        <article
          key={notice.id}
          className="surface-card rounded-[1.5rem] p-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[0.72rem] font-medium text-[var(--brand)]">
              {notice.badge}
            </span>
            <span className="text-xs font-medium tracking-[-0.01em] text-[var(--ink-soft)]">
              {notice.date}
            </span>
            {notice.important ? (
              <span className="rounded-full bg-[#fff0f4] px-3 py-1 text-[0.72rem] font-medium text-[#c65473]">
                Priority
              </span>
            ) : null}
            {isNoticeNew(notice.date) ? (
              <span className="rounded-full bg-[var(--brand)] px-3 py-1 text-[0.72rem] font-medium text-white">
                New
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[var(--ink)]">
            {notice.title}
          </h3>
          <p className="mt-2 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
            {notice.description}
          </p>
          <p className="mt-2 text-xs font-medium tracking-[-0.01em] text-[var(--ink-soft)]">
            Audience: {notice.audience}
          </p>
        </article>
      ))}
    </div>
  );
}
