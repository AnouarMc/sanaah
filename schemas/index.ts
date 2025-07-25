import z from "zod";

export const EmailSchema = z.email(
  "Email address must be a valid email address."
);
export type Email = z.infer<typeof EmailSchema>;
