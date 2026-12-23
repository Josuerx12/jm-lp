import "server-only";

import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { burnPasswordCheck, verifyPassword } from "@/lib/auth/password";
import { db } from "@/lib/db";
import { clientIp, consumeLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/schemas";

const WINDOW = 15 * 60;

export const authOptions: NextAuthOptions = {
  // Login por senha no next-auth só funciona com sessão JWT.
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/login", error: "/login" },
  providers: [
    CredentialsProvider({
      credentials: { email: {}, password: {} },
      async authorize(credentials, req) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;
        const ip = clientIp(req.headers);

        const allowed = await Promise.all([
          consumeLimit({
            scope: "login-par",
            id: `${email}|${ip}`,
            max: 8,
            windowSeconds: WINDOW,
          }),
          consumeLimit({
            scope: "login-ip",
            id: ip,
            max: 40,
            windowSeconds: WINDOW,
          }),
          consumeLimit({
            scope: "login-email",
            id: email,
            max: 100,
            windowSeconds: WINDOW,
          }),
        ]);
        if (allowed.includes(false)) throw new Error("MUITAS_TENTATIVAS");

        const user = await db().user.findUnique({ where: { email } });
        if (!user) {
          await burnPasswordCheck(password);
          return null;
        }
        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid || !user.active) return null;
        return { id: user.id, sessionVersion: user.sessionVersion };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.sessionVersion = user.sessionVersion;
      }
      return token;
    },
    session({ session, token }) {
      session.userId = token.sub ?? "";
      session.sessionVersion = token.sessionVersion;
      return session;
    },
  },
};
