"use server";

import { UnknownError } from "@/types";
import {
  removeUser,
  updateUserName,
  updateUserPassword,
  verifyUserPassword,
} from "@/db/user";
import { auth, updateServerSession } from "@/auth";

export const updateName = async (name: string) => {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    await updateUserName(userId, name);
    await updateServerSession({ user: { name } });
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const deleteUser = async () => {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    await removeUser(userId);
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};

export const updatePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    const email = session?.user?.email;
    if (!userId || !email) {
      return {
        success: false,
        error: { message: "Unauthorized action" },
      };
    }

    const valid = await verifyUserPassword({
      email,
      password: currentPassword,
    });
    if (!valid) {
      return {
        success: false,
        error: { message: "Current password is incorrect" },
      };
    }
    await updateUserPassword({ email, password: newPassword });

    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    };
  }
};
