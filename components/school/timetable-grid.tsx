type DayEntry = {
  day: string;
  slots: string[];
};

type TimetableGridProps = {
  items: DayEntry[];
};

export function TimetableGrid({ items }: TimetableGridProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <article key={item.day} className="surface-card rounded-[1.35rem] p-4">
          <h3 className="text-sm font-semibold tracking-[-0.02em] text-[var(--ink)]">
            {item.day}
          </h3>
          <ul className="mt-3 grid gap-2">
            {item.slots.map((slot) => (
              <li
                key={slot}
                className="rounded-[1rem] border border-[var(--line)] bg-[var(--canvas-strong)] px-3 py-2 text-sm tracking-[-0.02em] text-[var(--ink-soft)]"
              >
                {slot}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
