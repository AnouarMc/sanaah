"use server";

import {
  createProduct,
  getProductBySlug,
  updateProduct,
  updateProductArchive,
} from "@/db/product";
import z from "zod";
import { auth } from "@/auth";
import { UnknownError } from "@/types";
import { revalidatePath } from "next/cache";
import { Prisma, Role } from "@prisma/client";
import { ProductSchema, VariantsSchema } from "@/schemas";

export const toggleProductArchive = async (
  productId: string,
  archived: boolean
) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }
    await updateProductArchive(productId, archived);
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const addProduct = async (
  params: Prisma.ProductCreateInput & { variants: any[] }
) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const productValidation = ProductSchema.safeParse(params);
    if (!productValidation.success) {
      const errors = z.treeifyError(productValidation.error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors[0],
          description: errors.properties?.description?.errors[0],
          slug: errors.properties?.slug?.errors[0],
          images: errors.properties?.images?.errors[0],
        },
      };
    }

    const variantsValidation = VariantsSchema.safeParse(params.variants);
    if (!variantsValidation.success) {
      return {
        success: false,
        fieldErrors: { variant: "Invalid variants" },
      };
    }

    const existing = await getProductBySlug(params.slug);
    if (existing) {
      return {
        success: false,
        fieldErrors: {
          slug: "A product with this slug already exists",
        },
      };
    }

    await createProduct(params);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const modifyProduct = async (
  id: string,
  params: Prisma.ProductUpdateInput & { variants: any[] }
) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const productValidation = ProductSchema.partial().safeParse(params);
    if (!productValidation.success) {
      const errors = z.treeifyError(productValidation.error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors[0],
          description: errors.properties?.description?.errors[0],
          slug: errors.properties?.slug?.errors[0],
          images: errors.properties?.images?.errors[0],
        },
      };
    }

    const variantsValidation = VariantsSchema.safeParse(params.variants);
    if (!variantsValidation.success) {
      return {
        success: false,
        fieldErrors: { variant: "Invalid variants" },
      };
    }

    const existing = await getProductBySlug(params.slug as string);
    if (existing && existing.id !== id) {
      return {
        success: false,
        fieldErrors: {
          slug: "A product with this slug already exists",
        },
      };
    }

    await updateProduct(id, params);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
