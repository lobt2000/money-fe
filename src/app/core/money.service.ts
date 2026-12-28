import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { type Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import type { Balance, HistoryItem, HistoryPage, MoneyStatus, User } from './models';
import { Session } from './session';

/** The user's profile, wallet, payments and history. Keeps the balance in `Session` up to date. */
@Injectable({ providedIn: 'root' })
export class MoneyService {
  readonly #http = inject(HttpClient);
  readonly #session = inject(Session);
  readonly #url = environment.apiUrl;

  loadUser(): Observable<User> {
    return this.#http.get<User>(`${this.#url}/user`).pipe(tap((user) => this.#session.user.set(user)));
  }

  deposit(body: { amount: number; card: string }): Observable<Balance> {
    return this.#put('/wallet/deposit', body);
  }

  withdraw(body: { amount: number; card: string }): Observable<Balance> {
    return this.#put('/wallet/withdrawal', body);
  }

  pay(body: { amount: number; wallet: string; comment: string }): Observable<Balance> {
    return this.#put('/transaction/transact', body);
  }

  setStatus(transact_id: string, status: MoneyStatus): Observable<Balance> {
    return this.#put('/transaction/statusUpdate', { transact_id, status });
  }

  history(page: number, limit = 30): Observable<HistoryPage> {
    return this.#http.get<HistoryPage>(`${this.#url}/history`, { params: { page, limit } });
  }

  findHistory(id: string): Observable<HistoryItem[]> {
    return this.#http.get<HistoryItem[]>(`${this.#url}/history/search`, { params: { id } });
  }

  #put(path: string, body: object): Observable<Balance> {
    return this.#http
      .put<Balance>(this.#url + path, body)
      .pipe(tap((balance) => this.#session.setBalance(balance)));
  }
}
