import NextAuth, { CredentialsSignin } from "next-auth";

import bcrypt from "bcrypt";
import { prisma } from "@/db";
import crypto from "node:crypto";
import { sendEmail } from "@/lib/email";
import { SignInError, TooManyRequests } from "@/types";
import { getUserByEmail } from "@/db/user";
import { tokenTTLInSeconds } from "@/constants";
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
    Credentials({
      async authorize({ email, password }) {
        debugger;
        const { success } = await shouldRateLimit("credentials");
        if (success) {
          throw new TooManyRequests();
        }

        const user = await getUserByEmail(email as string);
        if (!user) {
          throw new SignInError();
        }

        const passwordMatch = await bcrypt.compare(
          password as string,
          user.password
        );
        if (!passwordMatch) {
          throw new SignInError();
        }

        return user;
      },
    }),
    {
      id: "verification",
      name: "verification",
      type: "email",
      maxAge: tokenTTLInSeconds,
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
});
