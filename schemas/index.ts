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

export const OrderProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  size: z.string(),
  color: z.object({ value: z.string(), name: z.string() }),
  discountPrice: z.number(),
  imageUrl: z.string(),
  quantity: z.number(),
});
export type OrderProduct = z.infer<typeof OrderProductSchema>;
