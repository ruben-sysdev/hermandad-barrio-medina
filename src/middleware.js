import { NextResponse } from 'next/server';

export function middleware(request) {
  const authCookie = request.cookies.get('userAuth');
  const { pathname } = request.nextUrl;

  // 1. Si el usuario va a la raíz (donde está el login), le dejamos pasar
  if (pathname === '/') {
    return NextResponse.next();
  }

  // 2. Si intenta ir a CUALQUIER otra carpeta y NO tiene la cookie, lo echamos
  if (!authCookie) {
    // Esto lo verás en la consola negra de VS Code para confirmar que funciona
    console.log("🛑 BLOQUEADO: Intento de acceso sin permiso a " + pathname);
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Esta configuración es vital para que Next.js sepa qué rutas vigilar
export const config = {
  matcher: [
    '/hermanos/:path*',
    '/tunicas/:path*',
    '/inventario/:path*',
    '/costaleros/:path*',
    '/agenda/:path*',
    '/semana-santa/:path*',
    '/historial/:path*'
  ],
};