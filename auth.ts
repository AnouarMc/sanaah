import {
  SignInEmailError,
  SignInPasswordError,
  TooManyRequests,
} from "@/types";
import bcrypt from "bcrypt";
import { prisma } from "@/db";
import NextAuth from "next-auth";
import crypto from "node:crypto";
import authConfig from "@/auth.config";
import { sendEmail } from "@/lib/email";
import { getUserByEmail } from "@/db/user";
import { TOKEN_TTL_IN_SECONDS } from "@/constants";
import { shouldRateLimit } from "@/lib/rate-limiter";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";

export const {
  handlers,
  auth,
  signIn,
  signOut,
  unstable_update: updateServerSession,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    ...authConfig.providers,
    Credentials({
      async authorize({ email, password }) {
        const { success } = await shouldRateLimit("credentials");
        if (success) {
          throw new TooManyRequests();
        }

        const user = await getUserByEmail(email as string);
        if (!user) {
          throw new SignInEmailError();
        }

        if (!user.password) {
          await sendEmail(email as string);
          throw new SignInPasswordError();
        }

        const passwordMatch = await bcrypt.compare(
          password as string,
          user.password
        );

        if (!passwordMatch) {
          throw new SignInPasswordError();
        }

        return user;
      },
    }),
    {
      id: "verification",
      name: "verification",
      type: "email",
      maxAge: TOKEN_TTL_IN_SECONDS,
      async generateVerificationToken() {
        const token = crypto.randomInt(100_000, 1_000_000).toString();
        return token;
      },
      async sendVerificationRequest({ identifier: email, token }) {
        const { success } = await shouldRateLimit("send-verification");
        if (success) {
          throw new TooManyRequests();
        }
        await sendEmail(email, token);
      },
    },
  ],
  callbacks: {
    async jwt({ token, session, user, trigger }) {
      if (trigger === "update") {
        return { ...token, ...session.user };
      }
      if (user) {
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
