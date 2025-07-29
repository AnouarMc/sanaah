import { prisma } from "@/db";

export const getCategories = async () => {
  return await prisma.category.findMany({
    select: {
      name: true,
      path: true,
    },
  });
};
