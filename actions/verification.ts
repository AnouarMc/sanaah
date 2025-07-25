import { signIn } from "@/auth";
import { EmailSchema } from "@/schemas";
import { TooManyRequests, UknownError } from "@/types";

export const sendVerification = async (email: string) => {
  try {
    const validatedEmail = EmailSchema.safeParse(email);
    if (!validatedEmail.success) {
      return new UknownError();
    }

    await signIn("verification", {
      email,
      redirect: false,
    });

    return { success: true, error: null };
  } catch (error) {
    if (error instanceof TooManyRequests) {
      return { success: false, error };
    }

    console.error(error);
    return { success: false, error: new UknownError() };
  }
};
