import { Component, inject } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { RouterOutlet } from '@angular/router';
import { Loading } from './core/loading';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatProgressBar],
  template: `
    @if (loading.active()) {
      <mat-progress-bar mode="indeterminate" aria-label="Loading" />
    }
    <router-outlet />
  `,
  styles: `
    mat-progress-bar {
      position: fixed;
      inset: 0 0 auto;
      z-index: 2000;
    }
  `,
})
export class App {
  protected readonly loading = inject(Loading);
}
