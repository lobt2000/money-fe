import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { PasswordField } from '../../shared/password-field';
import { errorText, samePasswords } from '../../shared/validators';
import { AuthCard } from './auth-card';

@Component({
  selector: 'app-registration',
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
    <app-auth-card heading="Create account" text="You get your own wallet as soon as you confirm your email.">
      <form class="form" [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field>
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" autocomplete="email" required />
          <mat-error>{{ errorText(form.controls.email) }}</mat-error>
        </mat-form-field>
        <app-password-field [control]="form.controls.password" />
        <app-password-field [control]="form.controls.confirmPassword" label="Repeat the password" />
        <button mat-flat-button type="submit" [disabled]="busy()">Create account</button>
      </form>
      <p class="muted">Already have an account? <a routerLink="/login">Sign in</a></p>
    </app-auth-card>
  `,
  styles: `
    a {
      color: var(--mat-sys-primary);
    }
  `,
})
export class Registration {
  readonly #auth = inject(AuthService);
  readonly #router = inject(Router);

  protected readonly errorText = errorText;
  protected readonly busy = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: samePasswords },
  );

  protected submit(): void {
    if (this.form.invalid || this.busy()) return;
    const { email, password } = this.form.getRawValue();
    this.busy.set(true);
    this.#auth
      .register({ email, password })
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => void this.#router.navigate(['/wait-email', 'registration']),
        error: () => {},
      });
  }
}
