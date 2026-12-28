import { Component, computed, inject, signal } from '@angular/core';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ChatService } from '../../core/chat.service';
import type { ChatCandidate } from '../../core/models';
import { onlyDigits } from '../../shared/validators';
import { WalletPipe } from '../../shared/wallet.pipe';

/** Closes with the id of the chosen person. */
@Component({
  imports: [
    WalletPipe,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
  ],
  template: `
    <h2 mat-dialog-title>New chat</h2>
    <mat-dialog-content>
      <mat-form-field subscriptSizing="dynamic">
        <mat-label>Wallet number</mat-label>
        <input matInput inputmode="numeric" autocomplete="off" #query (input)="search.set(query.value)" />
      </mat-form-field>
      <ul>
        @for (person of people(); track person.id) {
          <li>
            <button mat-button type="button" class="wallet-number" (click)="dialog.close(person.id)">
              {{ person.wallet | wallet }}
            </button>
          </li>
        } @empty {
          <li class="empty">{{ loaded() ? 'Nobody found' : 'Loading' }}</li>
        }
      </ul>
    </mat-dialog-content>
    <mat-dialog-actions align="end"><button mat-button mat-dialog-close>Cancel</button></mat-dialog-actions>
  `,
  styles: `
    mat-form-field {
      width: 100%;
      /* Room for the label, which sits on the top border and would be cut off. */
      padding-top: var(--space-2);
      margin-bottom: var(--space-2);
    }

    ul {
      height: 280px;
      overflow-y: auto;
    }
  `,
})
export class NewChatDialog {
  protected readonly dialog = inject<MatDialogRef<NewChatDialog, string>>(MatDialogRef);
  protected readonly search = signal('');
  protected readonly loaded = signal(false);
  readonly #all = signal<ChatCandidate[]>([]);
  protected readonly people = computed(() => {
    const query = onlyDigits(this.search());
    return this.#all().filter((person) => person.wallet.includes(query));
  });

  constructor() {
    inject(ChatService)
      .candidates()
      .subscribe({
        next: (people) => {
          this.#all.set(people);
          this.loaded.set(true);
        },
        error: () => this.dialog.close(),
      });
  }
}
