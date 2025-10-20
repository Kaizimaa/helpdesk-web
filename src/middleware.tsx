import { AUTH_TOKEN } from './constant/constant';
import { NextResponse, NextRequest } from 'next/server';
import { protectedRoutes } from './route/routes';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(AUTH_TOKEN);
  const token_header = request.headers.get(AUTH_TOKEN) as string;
  
  if (protectedRoutes.find((page) => page === request.nextUrl.pathname)) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    return NextResponse.next();
  }

  if (token) {
    if (request.nextUrl.pathname === "/login") {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
}