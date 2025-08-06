"use server";

import z from "zod";
import { auth } from "@/auth";
import { UnknownError } from "@/types";
import { CategorySchema } from "@/schemas";
import { revalidatePath } from "next/cache";
import { removeProduct } from "@/db/product";
import { Prisma, Role } from "@prisma/client";
import {
  createCategory,
  getCategory,
  removeCategory,
  updateCategory,
} from "@/db/category";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const deleteProduct = async (productId: string) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }
    await removeProduct(productId);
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

export const deleteCategory = async (categoryId: string) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }
    await removeCategory(categoryId);
    revalidatePath("/admin/categories");
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const addCategory = async (params: Prisma.CategoryCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = CategorySchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
          slug: errors.properties?.slug?.errors?.[0],
        },
      };
    }

    const existing = await getCategory(params);
    if (existing) {
      return {
        success: false,
        fieldErrors: {
          ...(existing.name === params.name && {
            name: "A category with this name already exists",
          }),
          ...(existing.slug === params.slug && {
            slug: "This slug is already in use",
          }),
        },
      };
    }
    await createCategory(params);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const modifyCategory = async (params: Prisma.CategoryCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = CategorySchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
          slug: errors.properties?.slug?.errors?.[0],
        },
      };
    }

    const existing = await getCategory(params);
    if (existing && existing.id !== params.id) {
      return {
        success: false,
        fieldErrors: {
          ...(existing.name === params.name && {
            name: "A category with this name already exists",
          }),
          ...(existing.slug === params.slug && {
            slug: "This slug is already in use",
          }),
        },
      };
    }

    await updateCategory(params);
    redirect("/admin/categories");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
