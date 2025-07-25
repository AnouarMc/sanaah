import NextAuth from "next-auth";

import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./db";
import { tokenTTLInSeconds } from "./constants";
import crypto from "node:crypto";
import { TooManyRequests } from "./types";
import { shouldRateLimit } from "./lib/rate-limiter";
import { sendEmail } from "./lib/email";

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
    {
      id: "verification",
      name: "verification",
      type: "email",
      maxAge: tokenTTLInSeconds,
      async generateVerificationToken() {
        const token = crypto.randomInt(100_000, 1_000_000).toString();
        return token;
      },
      async sendVerificationRequest({ identifier: email, token, request }) {
        const { success } = shouldRateLimit("verification", request);
        if (success) {
          throw new TooManyRequests();
        }
        await sendEmail(email, token);
      },
    },
  ],
});
