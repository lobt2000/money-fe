import { Injectable } from '@angular/core';
import { Observable, retry, share, timer } from 'rxjs';
import { environment } from '../../environments/environment';
import type { ChatMessage } from './models';

const MAX_DELAY_MS = 30_000;
const UNAUTHORIZED = 4401;

/** Messages pushed by the server. Reconnects with growing pauses, and closes when nobody listens. */
@Injectable({ providedIn: 'root' })
export class LiveMessages {
  listen(token: string): Observable<ChatMessage> {
    return new Observable<ChatMessage>((subscriber) => {
      const socket = new WebSocket(new URL(environment.socketUrl, location.href.replace(/^http/, 'ws')));

      socket.onopen = () => socket.send(JSON.stringify({ meta: 'join', token }));
      socket.onmessage = ({ data }) => {
        const event = JSON.parse(data);
        if (event.event === 'get_message') subscriber.next(event.message);
      };
      socket.onclose = ({ code }) =>
        code === UNAUTHORIZED ? subscriber.complete() : subscriber.error(new Error('Connection lost'));

      return () => {
        socket.onclose = null;
        socket.close();
      };
    }).pipe(
      retry({
        delay: (_, attempt) => timer(Math.min(1000 * 2 ** (attempt - 1), MAX_DELAY_MS)),
        resetOnSuccess: true,
      }),
      share(),
    );
  }
}
