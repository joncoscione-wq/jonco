import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

// Rutas que solo puede usar el admin (pide usuario y contraseña).
// - /joncoadm: el panel
// - /api/upload y /api/migrate-*: siempre protegidas
// - cualquier /api/* que escriba (POST, PUT, PATCH, DELETE)
// /api/keepalive queda afuera: la protege CRON_SECRET.
function requiresAdmin(req: NextRequest): boolean {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/joncoadm')) return true;
  if (!pathname.startsWith('/api')) return false;
  if (pathname.startsWith('/api/keepalive')) return false;
  // Inscripciones: el público puede enviar (POST); ver y editar es solo admin
  if (pathname.startsWith('/api/inscripciones')) return req.method !== 'POST';
  if (pathname.startsWith('/api/upload') || pathname.startsWith('/api/migrate-')) return true;
  return req.method !== 'GET' && req.method !== 'HEAD';
}

function isAuthorized(req: NextRequest): boolean {
  const user = process.env.ADMIN_USER || 'jonco';
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false; // sin contraseña configurada, nadie entra

  const header = req.headers.get('authorization');
  if (!header?.startsWith('Basic ')) return false;

  try {
    const decoded = atob(header.slice(6));
    const sep = decoded.indexOf(':');
    return decoded.slice(0, sep) === user && decoded.slice(sep + 1) === password;
  } catch {
    return false;
  }
}

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (requiresAdmin(req)) {
    if (!isAuthorized(req)) {
      return new NextResponse('Acceso restringido', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Jonco ADM", charset="UTF-8"' },
      });
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/api')) return NextResponse.next();

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    '/api/:path*',
    '/joncoadm/:path*',
    '/joncoadm',
    '/((?!api|joncoadm|_next/static|_next/image|favicon\\.ico|branding|.*\\..*).*)',
  ],
};
