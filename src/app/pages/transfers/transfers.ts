import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { finalize, switchMap, tap } from 'rxjs';
import { MoneyService } from '../../core/money.service';
import { Notifier } from '../../core/notifier';
import { Session } from '../../core/session';
import { Confirm } from '../../shared/confirm-dialog';
import { atMost, digits16, errorText, money, onlyDigits } from '../../shared/validators';

type Direction = 'deposit' | 'withdrawal';

const TEXT = {
  deposit: {
    action: 'Deposit',
    question: 'to your wallet from this card?',
    done: 'The money is in your wallet',
  },
  withdrawal: {
    action: 'Withdraw',
    question: 'from your wallet to this card?',
    done: 'The money is on its way',
  },
} as const;

@Component({
  selector: 'app-transfers',
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatFormField,
    MatLabel,
    MatInput,
    MatHint,
    MatError,
  ],
  templateUrl: './transfers.html',
  styles: `
    mat-button-toggle {
      flex: 1;
    }

    button {
      margin-top: var(--space-3);
    }
  `,
})
export class Transfers {
  readonly #money = inject(MoneyService);
  readonly #notifier = inject(Notifier);
  readonly #confirm = inject(Confirm);
  private readonly formDirective = viewChild.required(FormGroupDirective);

  protected readonly user = inject(Session).user;
  protected readonly errorText = errorText;
  protected readonly busy = signal(false);
  protected readonly direction = signal<Direction>('deposit');
  protected readonly text = computed(() => TEXT[this.direction()]);
  protected readonly form = inject(FormBuilder).group({
    card: ['', [Validators.required, digits16]],
    amount: [
      null as number | null,
      [
        Validators.required,
        money,
        Validators.max(1_000_000),
        atMost(() => (this.direction() === 'withdrawal' ? (this.user()?.balance ?? 0) : Infinity)),
      ],
    ],
  });

  constructor() {
    // The limit depends on the direction and on the balance.
    effect(() => {
      this.direction();
      this.user();
      this.form.controls.amount.updateValueAndValidity();
    });
  }

  protected submit(): void {
    if (this.form.invalid || this.busy()) return;
    const { card, amount } = this.form.getRawValue();
    const body = { card: onlyDigits(card!), amount: amount! };
    const { action, question, done } = this.text();
    const request = this.direction() === 'deposit' ? this.#money.deposit(body) : this.#money.withdraw(body);

    this.#confirm
      .ask({ title: `${action}?`, text: `${action} $${body.amount.toFixed(2)} ${question}`, action })
      .pipe(
        tap(() => this.busy.set(true)),
        switchMap(() => request),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () => {
          this.#notifier.success(done);
          this.formDirective().resetForm();
        },
        error: () => {},
      });
  }
}
