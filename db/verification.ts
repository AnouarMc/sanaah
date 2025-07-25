import "server-only";

import { prisma } from "@/db";
import { createHash } from "node:crypto";
import { ExpiredToken, InvalidToken, TooManyRequests } from "@/types";
import { shouldRateLimit } from "@/lib/rate-limiter";

const authSecret = process.env.AUTH_SECRET;

export const verifyTokenOrThrow = async (
  email: string,
  token: string,
  shouldDelete: boolean = true
) => {
  // const { success } = await shouldRateLimit("verify-otp");
  // if (success) {
  //   throw new TooManyRequests();
  // }

  const hashedToken = createHash("sha256")
    .update(`${token}${authSecret}`)
    .digest("hex");

  const verification = await prisma.verificationToken.findFirst({
    where: {
      identifier: email,
      token: hashedToken,
    },
  });

  if (!verification) {
    throw new InvalidToken();
  }
  if (new Date() > verification.expires) {
    throw new ExpiredToken();
  }

  if (shouldDelete) {
    await prisma.verificationToken.deleteMany({
      where: {
        identifier: email,
        token: hashedToken,
      },
    });
  }
};
