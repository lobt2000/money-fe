import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';
import { Session } from './session';

export const signedInGuard: CanActivateFn = () =>
  inject(Session).signedIn() || inject(Router).createUrlTree(['/login']);

export const guestGuard: CanActivateFn = () =>
  !inject(Session).signedIn() || inject(Router).createUrlTree(['/home']);
