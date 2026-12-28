import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { LiveMessages } from '../core/live-messages';
import type { ChatMessage, ChatSummary, HistoryItem } from '../core/models';
import { Session } from '../core/session';
import { Chat } from './chat/chat';
import { History } from './history/history';
import { Payment } from './payment/payment';

const API = '/api/v1';
const user = { id: 'me', email: 'a@example.com', wallet_id: 'w1', wallet: '4798811485900948', balance: 100 };
const live = new Subject<ChatMessage>();

async function open<T>(page: Type<T>) {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: LiveMessages, useValue: { listen: () => live } },
    ],
  });
  const session = TestBed.inject(Session);
  session.start('token');
  session.user.set(user);
  const fixture = TestBed.createComponent(page);
  await fixture.whenStable();
  const element: HTMLElement = fixture.nativeElement;
  const button = (text: string) =>
    [...element.querySelectorAll('button')].find((item) => item.textContent?.includes(text));
  const type = (selector: string, value: string) => {
    const input = element.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  return { fixture, element, button, type, backend: TestBed.inject(HttpTestingController) };
}

describe('Payment', () => {
  it('sends clean values and refuses more than the balance', async () => {
    const { fixture, element, button, type, backend } = await open(Payment);
    backend.expectOne(`${API}/user`).flush(user);
    type('[formControlName=wallet]', '2849 7087 9524 4879');
    type('[formControlName=amount]', '100.5');
    button('Send money')!.click();
    await fixture.whenStable();
    backend.expectNone(`${API}/transaction/transact`);
    expect(element.textContent).toContain('This is more than your balance');

    type('[formControlName=amount]', '99.5');
    button('Send money')!.click();
    const { request } = backend.expectOne(`${API}/transaction/transact`);
    expect(request.body).toEqual({ wallet: '2849708795244879', amount: 99.5, comment: '' });
  });
});

describe('History', () => {
  const entry = (id: string, changes: Partial<HistoryItem>): HistoryItem => ({
    id,
    amount: 10,
    action: 'income',
    status: 'Success',
    date: new Date().toISOString(),
    card: null,
    wallet: '2849708795244879',
    comment: null,
    transact_id: `t-${id}`,
    ...changes,
  });
  const url = `${API}/history?page=0&limit=30`;

  it('offers the actions that the API allows', async () => {
    const { fixture, element, backend } = await open(History);
    const items = [
      entry('1', { action: 'payment', amount: -10 }),
      entry('2', { status: 'Pending' }),
      entry('3', { action: 'payment', amount: -10 }),
      entry('4', { action: 'payment', amount: -10, status: 'Pending' }),
    ];
    backend.expectOne(url).flush({ items, has_more: false });
    await fixture.whenStable();
    const actions = [...element.querySelectorAll('li')].map((item) =>
      [...item.querySelectorAll('button')].map((button) => button.textContent?.trim()),
    );
    expect(actions).toEqual([['Revert'], ['Accept', 'Decline'], [], []]);
  });

  it('accepts a payment and shows the new state', async () => {
    const { fixture, button, backend } = await open(History);
    backend.expectOne(url).flush({ items: [entry('1', { status: 'Pending' })], has_more: false });
    await fixture.whenStable();
    button('Accept')!.click();
    const request = backend.expectOne(`${API}/transaction/statusUpdate`);
    expect(request.request.body).toEqual({ transact_id: 't-1', status: 'Success' });
    request.flush({ balance: 110 });
    expect(TestBed.inject(Session).user()?.balance).toBe(110);
    backend.expectOne(url);
  });
});

describe('Chat', () => {
  const chat = (id: string): ChatSummary => ({
    chat_id: id,
    user1_id: 'me',
    user2_id: 'them',
    wallet_1: user.wallet,
    wallet_2: '2849708795244879',
    last_message: null,
  });
  const message = (id: string, chat_id: string, text: string): ChatMessage => ({
    message_id: id,
    chat_id,
    sender_id: 'them',
    text,
    send_date: new Date().toISOString(),
  });

  it('puts a live message only into the chat it belongs to', async () => {
    const { fixture, element, backend } = await open(Chat);
    backend.expectOne(`${API}/chat`).flush([chat('a'), chat('b')]);
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('.chat')!.click();
    backend.expectOne(`${API}/chat/message/a?page=0`).flush({ messages: [], has_more: false });

    live.next(message('1', 'b', 'for the other chat'));
    live.next(message('2', 'a', 'for this chat'));
    await fixture.whenStable();
    const thread = element.querySelector('.thread')!.textContent;
    expect(thread).toContain('for this chat');
    expect(thread).not.toContain('for the other chat');
  });
});
