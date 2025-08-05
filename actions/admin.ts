"use server";

import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { UnknownError } from "@/types";
import { revalidatePath } from "next/cache";
import { removeProduct } from "@/db/product";
import { removeCategory } from "@/db/category";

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
