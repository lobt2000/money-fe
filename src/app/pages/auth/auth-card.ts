import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/** The centred card shared by every page a signed-out user sees. */
@Component({
  selector: 'app-auth-card',
  imports: [MatIcon],
  template: `
    <main class="card">
      <p class="brand"><mat-icon aria-hidden="true">account_balance_wallet</mat-icon> Money</p>
      <h1>{{ heading() }}</h1>
      @if (text()) {
        <p class="muted">{{ text() }}</p>
      }
      <ng-content />
    </main>
  `,
  styles: `
    :host {
      display: grid;
      place-items: center;
      min-height: 100dvh;
      padding: var(--space-4);
    }

    main {
      display: grid;
      gap: var(--space-4);
      width: 100%;
      max-width: 420px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--mat-sys-primary);
      font-weight: 600;
    }
  `,
})
export class AuthCard {
  readonly heading = input.required<string>();
  readonly text = input('');
}
