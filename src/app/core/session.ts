import { computed, Injectable, signal } from '@angular/core';
import type { User } from './models';

const TOKEN_KEY = 'money.token';

/** Who is signed in. The token survives a reload, the profile is loaded again. */
@Injectable({ providedIn: 'root' })
export class Session {
  readonly #token = signal(localStorage.getItem(TOKEN_KEY));

  readonly token = this.#token.asReadonly();
  readonly signedIn = computed(() => this.#token() !== null);
  readonly user = signal<User | null>(null);

  start(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.user.set(null);
    this.#token.set(token);
  }

  end(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.#token.set(null);
    this.user.set(null);
  }

  setBalance({ balance }: { balance: number }): void {
    this.user.update((user) => user && { ...user, balance });
  }
}
