"use server";

import z from "zod";
import { signIn } from "@/auth";
import { redirect } from "next/navigation";
import { EmailSchema, SignupSchema } from "@/schemas";
import { createUser, getUserByEmail } from "@/db/user";
import { SignInError, TooManyRequests, UknownError } from "@/types";
import { verifyTokenOrThrow } from "@/db/verification";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { CredentialsSignin } from "next-auth";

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

export interface SignupInput {
  email: string;
  password: string;
  confirmPassword: string;
  otpCode: string;
}

export const signup = async (input: SignupInput) => {
  try {
    const { success, error } = SignupSchema.safeParse(input);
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

    await verifyTokenOrThrow(input.email, input.otpCode);
    await createUser(input);
    await signIn("credentials", {
      email: input.email,
      password: input.password,
      redirect: false,
    });
    redirect("/");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};

interface SigninInput {
  email: string;
  password: string;
}

export const signin = async (input: SigninInput) => {
  try {
    const { success } = EmailSchema.safeParse(input.email);
    if (!success) {
      return { success: false, error: new UknownError() };
    }

    await signIn("credentials", { ...input, redirect: false });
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
