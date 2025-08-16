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

export const ProductSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Product name is required" })
    .max(255, { message: "Name too long" }),
  description: z
    .string()
    .min(1, { message: "Product description is required" })
    .max(500, { message: "description too long" }),
  slug: z
    .string()
    .min(1, { message: "Slug is required" })
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      message: "Slug must be lowercase and hyphen-separated",
    }),
  archived: z.boolean().default(false),
  images: z
    .array(z.url({ message: "Invalid image URL" }))
    .min(1, "No images uploaded"),
  seoKeywords: z.string(),
  seoDescription: z.string(),
});

export const VariantSchema = z.object({
  colorId: z.uuid({ message: "Invalid color ID" }),
  sizeId: z.uuid({ message: "Invalid size ID" }),
  price: z
    .number({ message: "Price must be a number" })
    .min(0, { message: "Price must be >= 0" }),
  discountPrice: z.number().optional().default(0),
  stock: z
    .number({ message: "Stock must be a number" })
    .min(0, { message: "Stock must be >= 0" }),
});

export const VariantsSchema = z.array(VariantSchema).min(1, {
  message: "At least one variant is required",
});
