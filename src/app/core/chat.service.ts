import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type { ChatCandidate, ChatMessage, ChatSummary, MessagePage } from './models';

const URL = `${environment.apiUrl}/chat`;

@Injectable({ providedIn: 'root' })
export class ChatService {
  readonly #http = inject(HttpClient);

  chats(): Observable<ChatSummary[]> {
    return this.#http.get<ChatSummary[]>(URL);
  }

  candidates(): Observable<ChatCandidate[]> {
    return this.#http.get<ChatCandidate[]>(`${environment.apiUrl}/user/forChat`);
  }

  create(user_reciever_id: string): Observable<ChatSummary> {
    return this.#http.post<ChatSummary>(`${URL}/create`, { user_reciever_id });
  }

  messages(chatId: string, page: number): Observable<MessagePage> {
    return this.#http.get<MessagePage>(`${URL}/message/${chatId}`, { params: { page } });
  }

  send(chat_id: string, text: string): Observable<ChatMessage> {
    return this.#http.post<ChatMessage>(`${URL}/message/add`, { chat_id, text });
  }

  delete(chatId: string): Observable<unknown> {
    return this.#http.delete(`${URL}/${chatId}`);
  }
}
