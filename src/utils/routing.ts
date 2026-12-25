export type AppPage =
  | 'customer-auth'
  | 'home'
  | 'poojai'
  | 'speaker-profile'
  | 'account'
  | 'admin';

export interface RouteResolution {
  page: AppPage;
  speakerId: string | null;
  initialAuthMode?: 'login' | 'register' | 'forgot';
  redirectPath?: string;
}

export function resolveAppRoute(params: {
  pathname: string;
  hash: string;
  search: string;
  isCustomerAuthenticated: boolean;
}): RouteResolution {
  const pathname = (params.pathname || '/').replace(/\/+$/, '') || '/';
  const hash = params.hash || '';
  const search = params.search || '';

  // Admin portal remains strictly separated from customer authentication
  if (
    pathname === '/admin' ||
    pathname === '/admin/login' ||
    pathname === '/admin/dashboard' ||
    hash === '#admin'
  ) {
    return { page: 'admin', speakerId: null };
  }

  // Unauthenticated visitors land on Customer Login / Registration page and cannot access protected routes
  if (!params.isCustomerAuthenticated) {
    const initialAuthMode =
      pathname === '/register' || hash === '#register'
        ? 'register'
        : hash === '#forgot'
        ? 'forgot'
        : 'login';

    const needsRedirect =
      pathname === '/home' ||
      pathname === '/poojai' ||
      pathname === '/account' ||
      hash === '#poojai' ||
      hash === '#account' ||
      hash.startsWith('#speaker/');

    return {
      page: 'customer-auth',
      speakerId: null,
      initialAuthMode,
      redirectPath: needsRedirect ? '/' : undefined,
    };
  }

  // Logged-in customers revisiting /, /login, or /register go directly to /home
  if (pathname === '/' || pathname === '/login' || pathname === '/register') {
    if (hash.startsWith('#speaker/')) {
      const id = decodeURIComponent(hash.slice('#speaker/'.length));
      return { page: 'speaker-profile', speakerId: id };
    }
    if (hash === '#poojai' || search.includes('page=poojai')) {
      return { page: 'poojai', speakerId: null };
    }
    if (hash === '#account') {
      return { page: 'account', speakerId: null };
    }
    return { page: 'home', speakerId: null, redirectPath: '/home' };
  }

  if (pathname === '/account' || hash === '#account') {
    return { page: 'account', speakerId: null };
  }

  if (hash.startsWith('#speaker/')) {
    const id = decodeURIComponent(hash.slice('#speaker/'.length));
    return { page: 'speaker-profile', speakerId: id };
  }

  if (pathname === '/poojai' || hash === '#poojai' || search.includes('page=poojai')) {
    return { page: 'poojai', speakerId: null };
  }

  return { page: 'home', speakerId: null };
}
