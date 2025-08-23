"use server";

import {
  getColor,
  createColor,
  removeColor,
  countVariantsByColor,
  updateColor,
} from "@/db/color";
import z from "zod";
import { auth } from "@/auth";
import { UnknownError } from "@/types";
import { ColorSchema } from "@/schemas";
import { revalidatePath } from "next/cache";
import { Prisma, Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export const deleteColor = async (colorId: string) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const dependentCount = await countVariantsByColor(colorId);
    if (dependentCount > 0) {
      return {
        success: false,
        error: {
          message: "Cannot delete color: it is used by product variants.",
        },
      };
    }

    await removeColor(colorId);
    revalidatePath("/admin/colors");
    return { success: true };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const addColor = async (params: Prisma.ColorCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = ColorSchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
          value: errors.properties?.value?.errors?.[0],
        },
      };
    }

    const existing = await getColor(params);
    if (existing) {
      return {
        success: false,
        fieldErrors: {
          ...(existing.name.toLowerCase() === params.name.toLowerCase() && {
            name: "A color with this name already exists",
          }),
          ...(params.value &&
            existing.value &&
            existing.value.toLowerCase() === params.value.toLowerCase() && {
              value: "This value is already in use",
            }),
        },
      };
    }

    await createColor(params);
    return { success: true };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const modifyColor = async (params: Prisma.ColorCreateInput) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const { success, error } = ColorSchema.safeParse(params);
    if (!success) {
      const errors = z.treeifyError(error);
      return {
        success: false,
        fieldErrors: {
          name: errors.properties?.name?.errors?.[0],
          value: errors.properties?.value?.errors?.[0],
        },
      };
    }

    const existing = await getColor(params);
    if (existing && existing.id !== params.id) {
      const fieldErrors: Record<string, string> = {};

      if (existing.name.toLowerCase() === params.name.toLowerCase()) {
        fieldErrors.name = "A color with this name already exists";
      }

      if (
        params.value &&
        existing.value?.toLowerCase() === params.value.toLowerCase()
      ) {
        fieldErrors.value = "This value is already in use";
      }

      if (Object.keys(fieldErrors).length > 0) {
        return { success: false, fieldErrors };
      }
    }

    await updateColor(params);
    redirect("/admin/colors");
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
