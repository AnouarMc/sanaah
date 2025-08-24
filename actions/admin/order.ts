"use server";

import { auth } from "@/auth";
import { UnknownError } from "@/types";
import { updateOrderStatus } from "@/db/order";
import { OrderStatus, Role } from "@prisma/client";

export const modifyOrderStatus = async (
  orderId: string,
  status: OrderStatus
) => {
  try {
    const user = (await auth())?.user;
    if (user?.role !== Role.ADMIN) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }
    updateOrderStatus(orderId, status);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
