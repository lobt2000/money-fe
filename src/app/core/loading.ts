import { computed, Injectable, signal } from '@angular/core';

/** Counts running requests, so the bar stays until the last one ends. */
@Injectable({ providedIn: 'root' })
export class Loading {
  readonly #running = signal(0);
  readonly active = computed(() => this.#running() > 0);

  start(): void {
    this.#running.update((count) => count + 1);
  }

  stop(): void {
    this.#running.update((count) => count - 1);
  }
}
