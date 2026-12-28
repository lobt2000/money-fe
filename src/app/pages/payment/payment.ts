import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { finalize } from 'rxjs';
import { MoneyService } from '../../core/money.service';
import { Notifier } from '../../core/notifier';
import { Session } from '../../core/session';
import { atMost, digits16, errorText, money, onlyDigits } from '../../shared/validators';
import { WalletPipe } from '../../shared/wallet.pipe';

@Component({
  selector: 'app-payment',
  imports: [
    CurrencyPipe,
    WalletPipe,
    ReactiveFormsModule,
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    MatHint,
    MatError,
  ],
  templateUrl: './payment.html',
  styleUrl: './payment.scss',
})
export class Payment {
  readonly #money = inject(MoneyService);
  readonly #notifier = inject(Notifier);
  private readonly formDirective = viewChild.required(FormGroupDirective);

  protected readonly user = inject(Session).user;
  protected readonly errorText = errorText;
  protected readonly busy = signal(false);
  protected readonly form = inject(FormBuilder).group({
    wallet: ['', [Validators.required, digits16]],
    amount: [null as number | null, [Validators.required, money, atMost(() => this.user()?.balance ?? 0)]],
    comment: ['', Validators.maxLength(255)],
  });

  constructor() {
    // The balance may have changed since the page was last open.
    this.#money.loadUser().subscribe({ error: () => {} });
  }

  protected submit(): void {
    this.form.controls.amount.updateValueAndValidity();
    if (this.form.invalid || this.busy()) return;
    const { wallet, amount, comment } = this.form.getRawValue();

    this.busy.set(true);
    this.#money
      .pay({ wallet: onlyDigits(wallet!), amount: amount!, comment: comment ?? '' })
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => {
          this.#notifier.success('Sent. The money moves when the other person accepts it');
          this.formDirective().resetForm();
        },
        error: () => {},
      });
  }
}
