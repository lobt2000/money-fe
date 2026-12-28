import type { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Loading } from './loading';
import { Notifier } from './notifier';
import { Session } from './session';

/** Adds the token to API requests, shows progress and errors, and signs out when the token is refused. */
export const apiInterceptor: HttpInterceptorFn = (request, next) => {
  // The token must never leave for another host.
  if (!request.url.startsWith(environment.apiUrl)) return next(request);

  const session = inject(Session);
  const router = inject(Router);
  const notifier = inject(Notifier);
  const loading = inject(Loading);
  const token = session.token();

  loading.start();
  return next(token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && token && session.token() === token) {
        session.end();
        void router.navigate(['/login']);
      }
      notifier.error(messageOf(error));
      return throwError(() => error);
    }),
    finalize(() => loading.stop()),
  );
};

function messageOf(error: HttpErrorResponse): string {
  if (error.status === 0) return 'The server cannot be reached. Check your connection and try again';
  const message: unknown = error.error?.message;
  return typeof message === 'string' ? message : 'Something went wrong. Please try again';
}
