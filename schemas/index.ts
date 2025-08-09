import z from "zod";

export const EmailSchema = z.email(
  "Email address must be a valid email address"
);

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

export const CategorySchema = z.object({
  name: z.string().trim().min(1, "Enter name"),
  slug: z
    .string()
    .trim()
    .min(1, "Enter slug")
    .max(50, "Slug must be 50 characters or fewer")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must be lowercase, alphanumeric and may contain -"
    ),
});

export const ColorSchema = z.object({
  name: z.string().trim().min(1, "Enter name"),
  value: z
    .string()
    .trim()
    .regex(/^#([0-9a-fA-F]{3}){1,2}$/, "Invalid color code"),
});

export const SizeSchema = z.object({
  name: z.string().trim().min(1, "Enter name"),
});
