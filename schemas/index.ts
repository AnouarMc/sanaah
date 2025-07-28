import z from "zod";

export const EmailSchema = z
  .string()
  .min(1, "Email is a required field")
  .email("Email address must be a valid email address");

export const OtpSchema = z.string().min(6, "Enter code").max(6, "Invalid code");

export const PasswordSchema = z
  .string()
  .min(1, "Enter password")
  .min(8, "Your password must contain 8 or more characters");

export const SignupSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema,
  otpCode: OtpSchema,
});
