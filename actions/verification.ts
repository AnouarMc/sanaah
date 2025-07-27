"use server";

import {
  ExpiredToken,
  InvalidToken,
  TooManyRequests,
  UknownError,
} from "@/types";
import z from "zod";
import { signIn } from "@/auth";
import { OtpSchema } from "@/schemas";
import { redirect } from "next/navigation";
import { verifyTokenOrThrow } from "@/db/verification";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const sendVerification = async (email: string) => {
  try {
    await signIn("verification", {
      email,
      redirect: false,
    });
    return { success: true, error: { name: "", message: "" } };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof TooManyRequests) {
      return { success: false, error };
    }

    console.log(error);
    return { success: false, error: new UknownError() };
  }
};

interface VerifyOTPParams {
  email: string;
  otpCode: string;
  redirectTo: string;
}

export const verifyOTPCode = async ({
  email,
  otpCode,
  redirectTo,
}: VerifyOTPParams) => {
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
    redirect(redirectTo);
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
