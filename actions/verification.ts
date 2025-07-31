"use server";

import {
  ExpiredToken,
  InvalidToken,
  TooManyRequests,
  UnknownError,
} from "@/types";
import z from "zod";
import { signIn } from "@/auth";
import { EmailSchema, OtpSchema } from "@/schemas";
import { verifyTokenOrThrow } from "@/db/verification";

export const sendVerification = async (email: string) => {
  try {
    const result = EmailSchema.safeParse(email);
    if (!result.success) {
      return {
        success: false,
        fieldErrors: { email: z.treeifyError(result.error).errors[0] },
      };
    }

    await signIn("verification", {
      email,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof TooManyRequests) {
      return {
        success: false,
        error: { messsage: error.message },
      };
    }

    console.log(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const verifyOTPCode = async (email: string, otpCode: string) => {
  try {
    const result = OtpSchema.safeParse(otpCode);
    if (!result.success) {
      return {
        success: false,
        fieldErrors: {
          otpCode: z.treeifyError(result.error).errors[0],
        },
      };
    }

    await verifyTokenOrThrow(email, otpCode, false);
    return { success: true };
  } catch (error) {
    if (error instanceof TooManyRequests) {
      return {
        success: false,
        error: { message: error.message },
      };
    }

    if (error instanceof InvalidToken || error instanceof ExpiredToken) {
      return {
        success: false,
        fieldErrors: { otpCode: error.message },
      };
    }

    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
