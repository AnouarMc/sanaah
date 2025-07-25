"use server";

import {
  ExpiredToken,
  InvalidToken,
  TooManyRequests,
  UknownError,
} from "@/types";
import z from "zod";
import { OtpSchema } from "@/schemas";
import { redirect } from "next/navigation";
import { verifyTokenOrThrow } from "@/db/verification";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const verifyOTPCode = async (email: string, otpCode: string) => {
  try {
    const validatedCode = OtpSchema.safeParse(otpCode);
    if (!validatedCode.success) {
      return {
        success: false,
        error: {
          name: "field",
          message: z.treeifyError(validatedCode.error).errors[0],
        },
      };
    }

    await verifyTokenOrThrow(email, otpCode, false);
    redirect("/sign-up/password");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (
      error instanceof TooManyRequests ||
      error instanceof InvalidToken ||
      error instanceof ExpiredToken
    ) {
      return { success: false, error };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};
