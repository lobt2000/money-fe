import { Component, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { switchMap } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { MoneyService } from '../core/money.service';
import { Session } from '../core/session';
import { Confirm } from '../shared/confirm-dialog';

/** Navigation around the signed-in pages: a side rail on wide screens, a bottom bar on phones. */
@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatIcon,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
  ],
  template: `
    <nav aria-label="Main">
      @for (link of links; track link.path) {
        <a [routerLink]="link.path" routerLinkActive="active" ariaCurrentWhenActive="page">
          <mat-icon aria-hidden="true">{{ link.icon }}</mat-icon>
          <span>{{ link.label }}</span>
        </a>
      }
      <button mat-icon-button class="account" aria-label="Account" [matMenuTriggerFor]="account">
        <mat-icon>account_circle</mat-icon>
      </button>
      <mat-menu #account="matMenu">
        <p class="email">{{ session.user()?.email }}</p>
        <button mat-menu-item (click)="signOut()"><mat-icon>logout</mat-icon>Sign out</button>
        <button mat-menu-item (click)="deleteAccount()"><mat-icon>delete</mat-icon>Delete account</button>
      </mat-menu>
    </nav>
    <main>
      @if (session.user()) {
        <router-outlet />
      }
    </main>
  `,
  styleUrl: './shell.scss',
})
export class Shell {
  readonly #auth = inject(AuthService);
  readonly #router = inject(Router);
  readonly #confirm = inject(Confirm);

  protected readonly session = inject(Session);
  protected readonly links = [
    { path: '/home/payment', icon: 'payments', label: 'Pay' },
    { path: '/home/transfers', icon: 'currency_exchange', label: 'Transfers' },
    { path: '/home/history', icon: 'history', label: 'History' },
    { path: '/home/chat', icon: 'chat', label: 'Chat' },
  ];

  constructor() {
    inject(MoneyService)
      .loadUser()
      .subscribe({ error: () => {} });
  }

  protected signOut(): void {
    this.session.end();
    void this.#router.navigate(['/login']);
  }

  protected deleteAccount(): void {
    this.#confirm
      .ask({
        title: 'Delete your account?',
        text: 'Your wallet, its balance and your chats will be gone. This cannot be undone.',
        action: 'Delete account',
      })
      .pipe(switchMap(() => this.#auth.deleteAccount()))
      .subscribe({ next: () => void this.#router.navigate(['/login']), error: () => {} });
  }
}
