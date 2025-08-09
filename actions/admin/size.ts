"use server";

import {
  getSize,
  createSize,
  removeSize,
  updateSize,
  countVariantsBySize,
} from "@/db/size";
import z from "zod";
import { auth } from "@/auth";
import { SizeSchema } from "@/schemas";
import { UnknownError } from "@/types";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Prisma, Role } from "@prisma/client";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const deleteSize = async (sizeId: string) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const dependentCount = await countVariantsBySize(sizeId);
    if (dependentCount > 0) {
      return {
        success: false,
        error: {
          message: "Cannot delete size: it is used by product variants.",
        },
      };
    }

    await removeSize(sizeId);
    revalidatePath("/admin/sizes");
    return { success: true };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const addSize = async (params: Prisma.SizeCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = SizeSchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
        },
      };
    }

    const existing = await getSize(params);
    if (existing) {
      return {
        success: false,
        fieldErrors: {
          name: "A size with this name already exists",
        },
      };
    }

    await createSize(params);
    return { success: true };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const modifySize = async (params: Prisma.SizeCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = SizeSchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
        },
      };
    }

    const existing = await getSize(params);
    if (existing && existing.id !== params.id) {
      return {
        success: false,
        fieldErrors: {
          name: "A size with this name already exists",
        },
      };
    }

    await updateSize(params);
    redirect("/admin/sizes");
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
