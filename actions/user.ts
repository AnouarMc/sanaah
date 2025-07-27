"use server";

import z from "zod";
import { signIn } from "@/auth";
import { redirect } from "next/navigation";
import { EmailSchema, SignupSchema } from "@/schemas";
import { verifyTokenOrThrow } from "@/db/verification";
import { createUser, getUserByEmail, updateUserPassword } from "@/db/user";
import {
  ExpiredToken,
  InvalidToken,
  SignInError,
  TooManyRequests,
  UknownError,
} from "@/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const checkEmail = async (email: string) => {
  try {
    const { success, error } = EmailSchema.safeParse(email);
    if (!success) {
      return {
        success: false,
        error: { name: "", message: z.treeifyError(error).errors[0] },
      };
    }

    const existingAccount = await getUserByEmail(email);
    if (existingAccount) {
      redirect("/sign-in/password");
    } else {
      await signIn("verification", { email, redirect: false });
      redirect("/sign-up/verification");
    }
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof TooManyRequests) {
      return { success: false, error };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};

export interface SignupParams {
  email: string;
  password: string;
  confirmPassword: string;
  otpCode: string;
}

export const signup = async (params: SignupParams) => {
  try {
    const { success, error } = SignupSchema.safeParse(params);
    if (!success) {
      const formattedErrors = z.formatError(error);
      return {
        success: false,
        errors: {
          password: formattedErrors.password?._errors?.[0],
          confirmPassword: formattedErrors.confirmPassword?._errors?.[0],
        },
      };
    }

    await verifyTokenOrThrow(params.email, params.otpCode);
    await createUser(params);
    await signIn("credentials", {
      email: params.email,
      password: params.password,
      redirect: false,
    });
    redirect("/");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof TooManyRequests) {
      return { success: false, error };
    }

    if (error instanceof InvalidToken || error instanceof ExpiredToken) {
      return {
        success: false,
        error: { name: "root", message: "Session has expired" },
      };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};

interface SigninParams {
  email: string;
  password: string;
}

export const signin = async (params: SigninParams) => {
  try {
    const { success } = EmailSchema.safeParse(params.email);
    if (!success) {
      return { success: false, error: new UknownError() };
    }

    await signIn("credentials", { ...params, redirect: false });
    redirect("/");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof SignInError) {
      return { success: false, error };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};

export const updatePassword = async (params: SignupParams) => {
  try {
    const { success, error } = SignupSchema.safeParse(params);
    if (!success) {
      const formattedErrors = z.formatError(error);
      return {
        success: false,
        errors: {
          password: formattedErrors.password?._errors?.[0],
          confirmPassword: formattedErrors.confirmPassword?._errors?.[0],
        },
      };
    }

    await verifyTokenOrThrow(params.email, params.otpCode);
    await updateUserPassword(params);
    redirect("/sign-in");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof TooManyRequests) {
      return { success: false, error };
    }

    if (error instanceof InvalidToken || error instanceof ExpiredToken) {
      return {
        success: false,
        error: { name: "root", message: "Session has expired" },
      };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};
