import { formatDate } from '@angular/common';
import { inject, LOCALE_ID, Pipe, type PipeTransform } from '@angular/core';

/** "Today", "Yesterday", or the date. */
@Pipe({ name: 'day' })
export class DayPipe implements PipeTransform {
  readonly #locale = inject(LOCALE_ID);

  transform(value: Date | string): string {
    const date = new Date(value);
    const day = new Date();
    if (date.toDateString() === day.toDateString()) return 'Today';
    day.setDate(day.getDate() - 1);
    if (date.toDateString() === day.toDateString()) return 'Yesterday';
    return formatDate(date, 'd MMMM y', this.#locale);
  }
}
