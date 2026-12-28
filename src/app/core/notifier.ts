import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class Notifier {
  readonly #snackBar = inject(MatSnackBar);

  success(message: string): void {
    this.#snackBar.open(message, 'Close', { duration: 4000, verticalPosition: 'top' });
  }

  error(message: string): void {
    this.#snackBar.open(message, 'Close', {
      duration: 8000,
      politeness: 'assertive',
      verticalPosition: 'top',
    });
  }
}
