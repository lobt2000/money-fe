import { Component, computed, input } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AuthCard } from './auth-card';

@Component({
  selector: 'app-wait-email',
  imports: [AuthCard, MatAnchor, RouterLink],
  template: `
    <app-auth-card heading="Check your email" [text]="text()">
      <a matButton="outlined" routerLink="/login">Back to sign in</a>
    </app-auth-card>
  `,
})
export class WaitEmail {
  /** From the route. */
  readonly reason = input<string>();

  protected readonly text = computed(() =>
    this.reason() === 'reset'
      ? 'If this email has an account, we have sent a link to choose a new password.'
      : 'We have sent you a link. Open it to confirm your email and activate your wallet.',
  );
}
