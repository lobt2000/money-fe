import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { errorText } from '../../shared/validators';
import { AuthCard } from './auth-card';

@Component({
  selector: 'app-forget-password',
  imports: [AuthCard, ReactiveFormsModule, RouterLink, MatButton, MatFormField, MatLabel, MatInput, MatError],
  template: `
    <app-auth-card heading="Forgot your password?" text="Enter your email and we will send you a link.">
      <form class="form" (submit)="$event.preventDefault(); submit()">
        <mat-form-field>
          <mat-label>Email</mat-label>
          <input matInput type="email" [formControl]="email" autocomplete="email" required />
          <mat-error>{{ errorText(email) }}</mat-error>
        </mat-form-field>
        <button mat-flat-button type="submit" [disabled]="busy()">Send link</button>
      </form>
      <a routerLink="/login">Back to sign in</a>
    </app-auth-card>
  `,
  styles: `
    a {
      color: var(--mat-sys-primary);
    }
  `,
})
export class ForgetPassword {
  readonly #auth = inject(AuthService);
  readonly #router = inject(Router);

  protected readonly errorText = errorText;
  protected readonly busy = signal(false);
  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  protected submit(): void {
    this.email.markAsTouched();
    if (this.email.invalid || this.busy()) return;
    this.busy.set(true);
    this.#auth
      .forgetPassword(this.email.value)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({ next: () => void this.#router.navigate(['/wait-email', 'reset']), error: () => {} });
  }
}
