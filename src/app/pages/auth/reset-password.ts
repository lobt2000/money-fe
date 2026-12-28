import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { Notifier } from '../../core/notifier';
import { PasswordField } from '../../shared/password-field';
import { samePasswords } from '../../shared/validators';
import { AuthCard } from './auth-card';

@Component({
  selector: 'app-reset-password',
  imports: [AuthCard, PasswordField, ReactiveFormsModule, RouterLink, MatButton, MatAnchor],
  template: `
    @if (token()) {
      <app-auth-card heading="Choose a new password" text="You will be signed out on all your devices.">
        <form class="form" [formGroup]="form" (ngSubmit)="submit()">
          <app-password-field [control]="form.controls.password" label="New password" />
          <app-password-field [control]="form.controls.confirmPassword" label="Repeat the password" />
          <button mat-flat-button type="submit" [disabled]="busy()">Save password</button>
        </form>
      </app-auth-card>
    } @else {
      <app-auth-card heading="This link does not work" text="Ask for a new one and open it from the email.">
        <a matButton="filled" routerLink="/forget-password">Get a new link</a>
      </app-auth-card>
    }
  `,
})
export class ResetPassword {
  readonly #auth = inject(AuthService);
  readonly #router = inject(Router);
  readonly #notifier = inject(Notifier);

  /** From the query string. */
  readonly token = input<string>();

  protected readonly busy = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: samePasswords },
  );

  protected submit(): void {
    const token = this.token();
    if (this.form.invalid || this.busy() || !token) return;
    this.busy.set(true);
    this.#auth
      .resetPassword({ token, password: this.form.getRawValue().password })
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => {
          this.#notifier.success('Your password has been changed');
          void this.#router.navigate(['/login']);
        },
        error: () => {},
      });
  }
}
