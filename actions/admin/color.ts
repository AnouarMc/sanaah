"use server";

import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { UnknownError } from "@/types";
import { countVariantsByColor, removeColor } from "@/db/color";
import { revalidatePath } from "next/cache";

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
