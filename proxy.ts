import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

/**
 * Atalho para quem não tem sessão. Não é a proteção: a autorização de verdade
 * está em lib/auth/dal.ts, chamada por cada página, action e rota.
 */
export async function proxy(request: NextRequest) {
  if (await getToken({ req: request })) return NextResponse.next();
  const login = new URL("/login", request.url);
  const { pathname, search } = request.nextUrl;
  if (pathname !== "/painel") login.searchParams.set("de", pathname + search);
  return NextResponse.redirect(login);
}

export const config = { matcher: ["/painel/:path*"] };
