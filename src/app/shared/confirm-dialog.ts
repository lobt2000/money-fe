import { Component, inject, Injectable } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { filter, map, type Observable } from 'rxjs';

interface Question {
  title: string;
  text: string;
  /** What happens on "yes", such as "Delete chat". */
  action: string;
}

@Component({
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButton],
  template: `
    <h2 mat-dialog-title>{{ question.title }}</h2>
    <mat-dialog-content>{{ question.text }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button [mat-dialog-close]="true">{{ question.action }}</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmDialog {
  protected readonly question = inject<Question>(MAT_DIALOG_DATA);
}

@Injectable({ providedIn: 'root' })
export class Confirm {
  readonly #dialog = inject(MatDialog);

  /** Emits once if the user agrees, and just completes if not. */
  ask(question: Question): Observable<void> {
    return this.#dialog
      .open(ConfirmDialog, { data: question, width: '400px' })
      .afterClosed()
      .pipe(
        filter((agreed) => agreed === true),
        map(() => undefined),
      );
  }
}
