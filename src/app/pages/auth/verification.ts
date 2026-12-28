import { Component, inject, input, type OnInit, signal } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { AuthCard } from './auth-card';

const TEXT = {
  checking: ['Confirming your email', 'This takes a moment.'],
  done: ['Email confirmed', 'Your wallet is ready. You can sign in now.'],
  failed: ['This link does not work', 'It may have expired. Sign in to get a new confirmation email.'],
} as const;

@Component({
  selector: 'app-verification',
  imports: [AuthCard, MatAnchor, RouterLink],
  template: `
    <app-auth-card [heading]="TEXT[state()][0]" [text]="TEXT[state()][1]">
      @if (state() !== 'checking') {
        <a matButton="filled" routerLink="/login">Sign in</a>
      }
    </app-auth-card>
  `,
})
export class Verification implements OnInit {
  readonly #auth = inject(AuthService);

  /** From the query string. */
  readonly token = input<string>();

  protected readonly TEXT = TEXT;
  protected readonly state = signal<keyof typeof TEXT>('checking');

  ngOnInit(): void {
    const token = this.token();
    if (!token) {
      this.state.set('failed');
      return;
    }
    this.#auth.verify(token).subscribe({
      next: () => this.state.set('done'),
      error: () => this.state.set('failed'),
    });
  }
}
