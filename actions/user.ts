"use server";

import z from "zod";
import { signIn } from "@/auth";
import { EmailSchema } from "@/schemas";
import { getUserByEmail } from "@/db/user";
import { redirect } from "next/navigation";
import { TooManyRequests, UknownError } from "@/types";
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
      redirect("/sign-in/verification");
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
