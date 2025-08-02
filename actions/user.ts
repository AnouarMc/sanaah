"use server";

import {
  UnknownError,
  ExpiredToken,
  InvalidToken,
  TooManyRequests,
  SignInEmailError,
  SignInPasswordError,
} from "@/types";
import z from "zod";
import { signIn } from "@/auth";
import { redirect } from "next/navigation";
import { EmailSchema, SignupSchema } from "@/schemas";
import { verifyTokenOrThrow } from "@/db/verification";
import { sendVerification } from "@/actions/verification";
import { createUser, getUserByEmail, updateUserPassword } from "@/db/user";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const validateSignupParams = async (email: string, password: string) => {
  try {
    const schema = SignupSchema.omit({ otpCode: true });
    const { success, error } = schema.safeParse({
      email,
      password,
    });
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          email: errors.properties?.email?.errors?.[0],
          password: errors.properties?.password?.errors?.[0],
        },
      };
    }

    const existingAccount = await getUserByEmail(email);
    if (existingAccount) {
      return {
        success: false,
        fieldErrors: {
          email: "That email address is taken. Please try another.",
        },
      };
    }

    await sendVerification(email);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export interface SignupParams {
  email: string;
  password: string;
  otpCode: string;
}

export const signup = async (params: SignupParams) => {
  try {
    const result = SignupSchema.safeParse(params);
    if (!result.success) {
      return {
        success: false,
        fieldErrors: { otpCode: z.treeifyError(result.error).errors[0] },
      };
    }

    await verifyTokenOrThrow(params.email, params.otpCode);
    await createUser(params);
    await signIn("credentials", {
      email: params.email,
      password: params.password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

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

export const signin = async (email: string, password: string) => {
  try {
    const { success } = EmailSchema.safeParse(email);
    if (!success) {
      return {
        success: false,
        error: { message: new UnknownError().message },
      };
    }

    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof TooManyRequests) {
      return {
        success: false,
        error: { message: error.message },
      };
    }

    if (error instanceof SignInEmailError) {
      return {
        success: false,
        fieldErrors: { email: error.message },
      };
    }

    if (error instanceof SignInPasswordError) {
      return {
        success: false,
        fieldErrors: { password: error.message },
      };
    }

    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const resetPassword = async (
  params: SignupParams,
  redirecToCheckout = false
) => {
  try {
    const result = SignupSchema.safeParse(params);
    if (!result.success) {
      const formattedErrors = z.treeifyError(result.error);
      return {
        success: false,
        fieldErrors: {
          password: formattedErrors.properties?.password?.errors[0],
        },
      };
    }

    const { email, otpCode } = params;
    await verifyTokenOrThrow(email, otpCode);
    await updateUserPassword(params);
    const searchParams = redirecToCheckout ? "?redirect=checkout" : "";
    redirect(`/sign-in${searchParams}`);
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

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
