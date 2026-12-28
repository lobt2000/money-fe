import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { type Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Session } from './session';

const URL = `${environment.apiUrl}/auth`;

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly #http = inject(HttpClient);
  readonly #session = inject(Session);

  register(body: { email: string; password: string }): Observable<unknown> {
    return this.#http.post(`${URL}/register`, body);
  }

  login(body: { email: string; password: string }): Observable<unknown> {
    return this.#http
      .post<{ accessToken: string }>(`${URL}/login`, body)
      .pipe(tap(({ accessToken }) => this.#session.start(accessToken)));
  }

  verify(token: string): Observable<unknown> {
    return this.#http.post(`${URL}/verifyUser`, { token });
  }

  resendVerification(email: string): Observable<unknown> {
    return this.#http.post(`${URL}/resendVerification`, { email });
  }

  forgetPassword(email: string): Observable<unknown> {
    return this.#http.post(`${URL}/forgetPassword`, { email });
  }

  resetPassword(body: { token: string; password: string }): Observable<unknown> {
    return this.#http.post(`${URL}/resetPassword`, body);
  }

  deleteAccount(): Observable<unknown> {
    return this.#http.delete(`${URL}/delete`).pipe(tap(() => this.#session.end()));
  }
}
