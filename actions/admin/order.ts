"use server";

import { auth } from "@/auth";
import { prisma } from "@/db";
import { UnknownError } from "@/types";
import { Role } from "@prisma/client";

export const updateOrderStatus = async (orderId: string, status: string) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }
    return { success: true };
    //update status
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
