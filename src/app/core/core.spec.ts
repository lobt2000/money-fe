import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { apiInterceptor } from './api.interceptor';
import { guestGuard, signedInGuard } from './guards';
import { Loading } from './loading';
import { Notifier } from './notifier';
import { Session } from './session';

const user = { id: 'u1', email: 'a@example.com', wallet_id: 'w1', wallet: '1', balance: 5 };

function setup() {
  const errors: string[] = [];
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideHttpClient(withInterceptors([apiInterceptor])),
      provideHttpClientTesting(),
      { provide: Notifier, useValue: { error: (message: string) => errors.push(message) } },
    ],
  });
  const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  return {
    errors,
    navigate,
    http: TestBed.inject(HttpClient),
    backend: TestBed.inject(HttpTestingController),
    session: TestBed.inject(Session),
    loading: TestBed.inject(Loading),
  };
}

beforeEach(() => localStorage.clear());

describe('Session', () => {
  it('remembers the token until it ends', () => {
    const session = new Session();
    session.start('token');
    expect(new Session().token()).toBe('token');
    session.user.set(user);
    session.setBalance({ balance: 7 });
    expect(session.user()?.balance).toBe(7);
    session.end();
    expect(new Session().signedIn()).toBe(false);
    expect(session.user()).toBeNull();
  });
});

describe('guards', () => {
  it('send people where they belong', () => {
    const { session } = setup();
    const run = (guard: typeof signedInGuard) =>
      TestBed.runInInjectionContext(() => guard({} as never, {} as never));
    expect(String(run(signedInGuard) as UrlTree)).toBe('/login');
    expect(run(guestGuard)).toBe(true);
    session.start('token');
    expect(run(signedInGuard)).toBe(true);
    expect(String(run(guestGuard) as UrlTree)).toBe('/home');
  });
});

describe('apiInterceptor', () => {
  it('sends the token to the API only', () => {
    const { http, backend, session } = setup();
    session.start('token');
    http.get('/api/v1/user').subscribe();
    http.get('https://other.example/data').subscribe();
    expect(backend.expectOne('/api/v1/user').request.headers.get('Authorization')).toBe('Bearer token');
    expect(backend.expectOne('https://other.example/data').request.headers.has('Authorization')).toBe(false);
  });

  it('shows progress until the last request ends', () => {
    const { http, backend, loading } = setup();
    http.get('/api/v1/a').subscribe();
    http.get('/api/v1/b').subscribe({ error: () => {} });
    backend.expectOne('/api/v1/a').flush({});
    expect(loading.active()).toBe(true);
    backend.expectOne('/api/v1/b').flush({}, { status: 500, statusText: 'Error' });
    expect(loading.active()).toBe(false);
  });

  it('signs out when the token is refused, but not on a wrong password', () => {
    const { http, backend, session, navigate, errors } = setup();
    const refuse = (message: string) =>
      backend.expectOne('/api/v1/x').flush({ message }, { status: 401, statusText: 'Unauthorized' });

    http.get('/api/v1/x').subscribe({ error: () => {} });
    refuse('Invalid email or password');
    expect(navigate).not.toHaveBeenCalled();

    session.start('token');
    http.get('/api/v1/x').subscribe({ error: () => {} });
    refuse('Please sign in');
    expect(session.signedIn()).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/login']);
    expect(errors).toEqual(['Invalid email or password', 'Please sign in']);
  });
});
