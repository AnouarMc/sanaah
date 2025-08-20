import "server-only";

import bcrypt from "bcrypt";
import { prisma } from "@/db";
import { SignupParams } from "@/actions/user";

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async ({ email, password }: SignupParams) => {
  const hashed = await bcrypt.hash(password, 10);
  return await prisma.user.create({
    data: { email, password: hashed },
  });
};

export const removeUser = async (userId: string) => {
  await prisma.user.delete({
    where: {
      id: userId,
    },
  });
};

export const updateUserPassword = async ({
  email,
  password,
}: Omit<SignupParams, "otpCode">) => {
  const hashed = await bcrypt.hash(password, 10);
  return await prisma.user.update({
    data: { password: hashed },
    where: { email },
  });
};
export const verifyUserPassword = async ({
  email,
  password,
}: Omit<SignupParams, "otpCode">) => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { password: true },
  });

  if (!user || !user.password) {
    return false;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch;
};

export const updateUserName = async (userId: string, name: string) => {
  await prisma.user.update({
    data: { name },
    where: { id: userId },
  });
};
