import type { Routes } from '@angular/router';
import { guestGuard, signedInGuard } from './core/guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'login',
    title: 'Sign in · Money',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/auth/login').then((m) => m.Login),
  },
  {
    path: 'registration',
    title: 'Create account · Money',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/auth/registration').then((m) => m.Registration),
  },
  {
    path: 'wait-email/:reason',
    title: 'Check your email · Money',
    loadComponent: () => import('./pages/auth/wait-email').then((m) => m.WaitEmail),
  },
  {
    path: 'verification',
    title: 'Confirm email · Money',
    loadComponent: () => import('./pages/auth/verification').then((m) => m.Verification),
  },
  {
    path: 'forget-password',
    title: 'Forgot password · Money',
    loadComponent: () => import('./pages/auth/forget-password').then((m) => m.ForgetPassword),
  },
  {
    path: 'reset-password',
    title: 'New password · Money',
    loadComponent: () => import('./pages/auth/reset-password').then((m) => m.ResetPassword),
  },
  {
    path: 'home',
    canActivate: [signedInGuard],
    loadComponent: () => import('./pages/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'payment' },
      {
        path: 'payment',
        title: 'Send money · Money',
        loadComponent: () => import('./pages/payment/payment').then((m) => m.Payment),
      },
      {
        path: 'transfers',
        title: 'Transfers · Money',
        loadComponent: () => import('./pages/transfers/transfers').then((m) => m.Transfers),
      },
      {
        path: 'history',
        title: 'History · Money',
        loadComponent: () => import('./pages/history/history').then((m) => m.History),
      },
      {
        path: 'chat',
        title: 'Chat · Money',
        loadComponent: () => import('./pages/chat/chat').then((m) => m.Chat),
      },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
