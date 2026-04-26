type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="surface-card group rounded-[1.4rem] px-5 py-4"
        >
          <summary className="cursor-pointer list-none pr-8 text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
            {item.question}
          </summary>
          <p className="mt-3 text-sm leading-7 tracking-[-0.02em] text-[var(--ink-soft)]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
