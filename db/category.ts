import "server-only";

import { prisma } from "@/db";

export const getCategories = async () => {
  return await prisma.category.findMany({
    select: {
      name: true,
      path: true,
    },
  });
};

export type CategoryWithCount = Awaited<
  ReturnType<typeof getAdminCategories>
>[number];
export const getAdminCategories = async () => {
  return await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      path: true,
      _count: {
        select: { products: true },
      },
    },
    orderBy: { name: "asc" },
  });
};

export const removeCategory = async (categoryId: string) => {
  await prisma.category.delete({
    where: { id: categoryId },
  });
};
