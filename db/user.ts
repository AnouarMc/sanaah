import "server-only";

import bcrypt from "bcrypt";
import { prisma } from "@/db";
import { SignupInput } from "@/actions/user";

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async ({ email, password }: SignupInput) => {
  const hashed = await bcrypt.hash(password, 10);
  return await prisma.user.create({
    data: { email, password: hashed },
  });
};
