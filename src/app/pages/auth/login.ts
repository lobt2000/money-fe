import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { PasswordField } from '../../shared/password-field';
import { errorText } from '../../shared/validators';
import { AuthCard } from './auth-card';

const FORBIDDEN = 403;

@Component({
  selector: 'app-login',
  imports: [
    AuthCard,
    PasswordField,
    ReactiveFormsModule,
    RouterLink,
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
  ],
  template: `
    <app-auth-card heading="Sign in">
      <form class="form" [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field>
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" autocomplete="email" required />
          <mat-error>{{ errorText(form.controls.email) }}</mat-error>
        </mat-form-field>
        <app-password-field [control]="form.controls.password" autocomplete="current-password" />
        <button mat-flat-button type="submit" [disabled]="busy()">Sign in</button>
        @if (unverified()) {
          <button mat-stroked-button type="button" (click)="resend()">
            Send the confirmation email again
          </button>
        }
      </form>
      <a routerLink="/forget-password">Forgot your password?</a>
      <p class="muted">New here? <a routerLink="/registration">Create an account</a></p>
    </app-auth-card>
  `,
  styles: `
    a {
      color: var(--mat-sys-primary);
    }
  `,
})
export class Login {
  readonly #auth = inject(AuthService);
  readonly #router = inject(Router);

  protected readonly errorText = errorText;
  protected readonly busy = signal(false);
  protected readonly unverified = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid || this.busy()) return;
    this.busy.set(true);
    this.#auth
      .login(this.form.getRawValue())
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => void this.#router.navigate(['/home']),
        error: (error: HttpErrorResponse) => this.unverified.set(error.status === FORBIDDEN),
      });
  }

  protected resend(): void {
    this.#auth.resendVerification(this.form.getRawValue().email).subscribe({
      next: () => void this.#router.navigate(['/wait-email', 'registration']),
      error: () => {},
    });
  }
}
