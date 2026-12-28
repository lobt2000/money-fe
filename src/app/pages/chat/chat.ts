import { DatePipe } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { filter, switchMap } from 'rxjs';
import { ChatService } from '../../core/chat.service';
import { LiveMessages } from '../../core/live-messages';
import type { ChatMessage, ChatSummary } from '../../core/models';
import { Session } from '../../core/session';
import { Confirm } from '../../shared/confirm-dialog';
import { groupByDay } from '../../shared/day';
import { DayPipe } from '../../shared/day.pipe';
import { onlyDigits } from '../../shared/validators';
import { WalletPipe } from '../../shared/wallet.pipe';
import { NewChatDialog } from './new-chat-dialog';

@Component({
  selector: 'app-chat',
  imports: [
    DatePipe,
    DayPipe,
    WalletPipe,
    ReactiveFormsModule,
    MatButton,
    MatIconButton,
    MatFormField,
    MatLabel,
    MatInput,
    MatIcon,
  ],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  readonly #chatService = inject(ChatService);
  readonly #session = inject(Session);
  readonly #dialog = inject(MatDialog);
  readonly #confirm = inject(Confirm);
  private readonly thread = viewChild<ElementRef<HTMLElement>>('thread');
  readonly #chats = signal<ChatSummary[]>([]);
  readonly #messages = signal<ChatMessage[]>([]);
  #page = 0;

  protected readonly userId = computed(() => this.#session.user()?.id);
  protected readonly loaded = signal(false);
  protected readonly search = signal('');
  protected readonly selected = signal<ChatSummary | null>(null);
  protected readonly hasMore = signal(false);
  protected readonly days = computed(() => groupByDay(this.#messages(), (message) => message.send_date));
  protected readonly text = new FormControl('', { nonNullable: true });

  /** Chats with the other person's wallet, the most recently active first. */
  protected readonly chats = computed(() => {
    const query = onlyDigits(this.search());
    return this.#chats()
      .filter((chat) => this.walletOf(chat).includes(query))
      .sort((a, b) => (b.last_message?.send_date ?? '9').localeCompare(a.last_message?.send_date ?? '9'));
  });
  /** Changes only when a message is added at the end, not when older ones are loaded. */
  readonly #newestId = computed(() => this.#messages().at(-1)?.message_id);

  constructor() {
    this.#loadChats();

    inject(LiveMessages)
      .listen(this.#session.token()!)
      .pipe(takeUntilDestroyed())
      .subscribe((message) => this.#receive(message));

    afterRenderEffect(() => {
      this.#newestId();
      const thread = this.thread()?.nativeElement;
      if (thread) thread.scrollTop = thread.scrollHeight;
    });
  }

  protected walletOf(chat: ChatSummary): string {
    return chat.user1_id === this.userId() ? chat.wallet_2 : chat.wallet_1;
  }

  protected open(chat: ChatSummary): void {
    if (chat.chat_id === this.selected()?.chat_id) return;
    this.close();
    this.selected.set(chat);
    this.#loadPage(0);
  }

  protected close(): void {
    this.selected.set(null);
    this.#messages.set([]);
    this.hasMore.set(false);
    this.text.reset();
  }

  protected loadOlder(): void {
    this.#loadPage(this.#page + 1);
  }

  protected send(): void {
    const chat = this.selected();
    const text = this.text.value.trim();
    if (!chat || !text) return;
    this.text.reset();
    this.#chatService.send(chat.chat_id, text).subscribe({
      next: (message) => this.#receive(message),
      // Give the text back, unless something new is being written.
      error: () => {
        if (this.selected() === chat && !this.text.value) this.text.setValue(text);
      },
    });
  }

  protected startChat(): void {
    this.#dialog
      .open<NewChatDialog, void, string>(NewChatDialog, { width: '400px' })
      .afterClosed()
      .pipe(
        filter((id): id is string => Boolean(id)),
        switchMap((id) => this.#chatService.create(id)),
      )
      .subscribe({
        next: (chat) => {
          this.#chats.update((chats) => [chat, ...chats.filter((other) => other.chat_id !== chat.chat_id)]);
          this.open(chat);
        },
        error: () => {},
      });
  }

  protected deleteChat(chat: ChatSummary): void {
    this.#confirm
      .ask({
        title: 'Delete this chat?',
        text: 'All its messages will be deleted for both of you.',
        action: 'Delete chat',
      })
      .pipe(switchMap(() => this.#chatService.delete(chat.chat_id)))
      .subscribe({
        next: () => {
          this.#chats.update((chats) => chats.filter((other) => other.chat_id !== chat.chat_id));
          if (this.selected()?.chat_id === chat.chat_id) this.close();
        },
        error: () => {},
      });
  }

  #loadChats(): void {
    this.#chatService.chats().subscribe({
      next: (chats) => {
        this.#chats.set(chats);
        this.loaded.set(true);
      },
      error: () => {},
    });
  }

  #loadPage(page: number): void {
    const chatId = this.selected()?.chat_id;
    if (!chatId) return;
    this.#chatService.messages(chatId, page).subscribe({
      next: ({ messages, has_more }) => {
        if (this.selected()?.chat_id !== chatId) return;
        this.#page = page;
        this.hasMore.set(has_more);
        // Messages that arrived meanwhile shift the pages, so some may already be on screen.
        const known = new Set(this.#messages().map((message) => message.message_id));
        this.#messages.update((current) => [
          ...messages.filter((message) => !known.has(message.message_id)),
          ...current,
        ]);
      },
      error: () => {},
    });
  }

  #receive(message: ChatMessage): void {
    if (!this.#chats().some((chat) => chat.chat_id === message.chat_id)) {
      // Somebody has just opened a chat with this user.
      this.#loadChats();
      return;
    }
    this.#chats.update((chats) =>
      chats.map((chat) => (chat.chat_id === message.chat_id ? { ...chat, last_message: message } : chat)),
    );
    if (this.selected()?.chat_id === message.chat_id) {
      this.#messages.update((messages) => [...messages, message]);
    }
  }
}
