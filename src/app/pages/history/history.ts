import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MoneyService } from '../../core/money.service';
import type { HistoryItem, MoneyStatus } from '../../core/models';
import { Notifier } from '../../core/notifier';
import { groupByDay } from '../../shared/day';
import { DayPipe } from '../../shared/day.pipe';
import { WalletPipe } from '../../shared/wallet.pipe';

const LABEL: Record<HistoryItem['action'], string> = {
  deposit: 'Deposit from',
  withdrawal: 'Withdrawal to',
  payment: 'Payment to',
  income: 'Payment from',
};
const STATUS: Record<MoneyStatus, string> = {
  Pending: 'Waiting for approval',
  Cancel: 'Declined',
  Revert: 'Reverted',
  Success: '',
};
const DONE: Record<Exclude<MoneyStatus, 'Pending'>, string> = {
  Success: 'Payment accepted',
  Cancel: 'Payment declined',
  Revert: 'Payment reverted',
};

@Component({
  selector: 'app-history',
  imports: [
    CurrencyPipe,
    DatePipe,
    DayPipe,
    NgTemplateOutlet,
    WalletPipe,
    ReactiveFormsModule,
    MatButton,
    MatIconButton,
    MatFormField,
    MatLabel,
    MatInput,
    MatSuffix,
    MatIcon,
  ],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  readonly #money = inject(MoneyService);
  readonly #notifier = inject(Notifier);
  readonly #items = signal<HistoryItem[]>([]);
  #page = 0;

  protected readonly labelOf = (item: HistoryItem) => LABEL[item.action];
  protected readonly statusOf = (item: HistoryItem) => STATUS[item.status];
  protected readonly loaded = signal(false);
  protected readonly hasMore = signal(false);
  protected readonly busy = signal(false);
  protected readonly search = new FormControl('', { nonNullable: true });
  /** Null while nothing has been searched. */
  protected readonly found = signal<HistoryItem[] | null>(null);

  protected readonly days = computed(() =>
    groupByDay(this.#items(), (item) => item.date).map((day) => ({
      ...day,
      total: day.items.reduce((sum, item) => sum + (item.status === 'Success' ? item.amount : 0), 0),
    })),
  );
  /** Only the latest entry can be reverted, see the API. */
  protected readonly latestId = computed(() => this.#items()[0]?.id);

  constructor() {
    this.#reload();
  }

  protected loadMore(): void {
    this.busy.set(true);
    this.#money.history(this.#page + 1).subscribe({
      next: ({ items, has_more }) => {
        this.#page++;
        // A new entry shifts the pages, so the first ones may already be on screen.
        const known = new Set(this.#items().map((item) => item.id));
        this.#items.update((current) => [...current, ...items.filter((item) => !known.has(item.id))]);
        this.hasMore.set(has_more);
        this.busy.set(false);
      },
      error: () => this.busy.set(false),
    });
  }

  protected setStatus(item: HistoryItem, status: Exclude<MoneyStatus, 'Pending'>): void {
    if (!item.transact_id || this.busy()) return;
    this.busy.set(true);
    this.#money.setStatus(item.transact_id, status).subscribe({
      next: () => {
        this.#notifier.success(DONE[status]);
        this.clearSearch();
        this.#reload();
      },
      // Somebody else may have changed the payment, so show its current state.
      error: () => this.#reload(),
    });
  }

  protected find(): void {
    const id = this.search.value.trim();
    if (!id) return this.clearSearch();
    this.#money.findHistory(id).subscribe({ next: (items) => this.found.set(items), error: () => {} });
  }

  protected clearSearch(): void {
    this.search.reset();
    this.found.set(null);
  }

  #reload(): void {
    this.busy.set(true);
    this.#money.history(0).subscribe({
      next: ({ items, has_more }) => {
        this.#page = 0;
        this.#items.set(items);
        this.hasMore.set(has_more);
        this.loaded.set(true);
        this.busy.set(false);
      },
      error: () => this.busy.set(false),
    });
  }
}
