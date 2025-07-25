import z from "zod";

export const EmailSchema = z.email(
  "Email address must be a valid email address."
);

export const OtpSchema = z.string().min(6, "Enter code").max(6, "Invalid code");

export const SignupSchema = z
  .object({
    email: EmailSchema,
    otpCode: OtpSchema,
    password: z
      .string()
      .min(1, "Enter password")
      .min(8, "Your password must contain 8 or more characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
