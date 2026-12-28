export interface Day<T> {
  date: Date;
  items: T[];
}

/** Groups consecutive items by calendar day in the user's own time zone. */
export function groupByDay<T>(items: readonly T[], dateOf: (item: T) => string): Day<T>[] {
  const days: Day<T>[] = [];
  for (const item of items) {
    const date = new Date(dateOf(item));
    const last = days.at(-1);
    if (last && last.date.toDateString() === date.toDateString()) last.items.push(item);
    else days.push({ date, items: [item] });
  }
  return days;
}
