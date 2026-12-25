import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAppRoute } from './routing';

test('unauthenticated visitors see customer login/register and cannot access /home, /poojai, or /account', () => {
  assert.deepEqual(
    resolveAppRoute({ pathname: '/', hash: '', search: '', isCustomerAuthenticated: false }),
    { page: 'customer-auth', speakerId: null, initialAuthMode: 'login', redirectPath: undefined }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/register', hash: '', search: '', isCustomerAuthenticated: false }),
    { page: 'customer-auth', speakerId: null, initialAuthMode: 'register', redirectPath: undefined }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/account', hash: '', search: '', isCustomerAuthenticated: false }),
    { page: 'customer-auth', speakerId: null, initialAuthMode: 'login', redirectPath: '/' }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/home', hash: '', search: '', isCustomerAuthenticated: false }),
    { page: 'customer-auth', speakerId: null, initialAuthMode: 'login', redirectPath: '/' }
  );
});

test('logged-in customers revisiting /, /login, or /register enter /home directly and can open /account', () => {
  assert.deepEqual(
    resolveAppRoute({ pathname: '/', hash: '', search: '', isCustomerAuthenticated: true }),
    { page: 'home', speakerId: null, redirectPath: '/home' }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/login', hash: '', search: '', isCustomerAuthenticated: true }),
    { page: 'home', speakerId: null, redirectPath: '/home' }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/account', hash: '', search: '', isCustomerAuthenticated: true }),
    { page: 'account', speakerId: null }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/home', hash: '', search: '', isCustomerAuthenticated: true }),
    { page: 'home', speakerId: null }
  );
});

test('admin routes remain strictly separated regardless of customer session state', () => {
  assert.deepEqual(
    resolveAppRoute({ pathname: '/admin', hash: '', search: '', isCustomerAuthenticated: false }),
    { page: 'admin', speakerId: null }
  );
  assert.deepEqual(
    resolveAppRoute({ pathname: '/admin/dashboard', hash: '', search: '', isCustomerAuthenticated: true }),
    { page: 'admin', speakerId: null }
  );
});
