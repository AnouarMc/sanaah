import "server-only";

import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

export const getCategories = async () => {
  return await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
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
      slug: true,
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

export const createCategory = async (category: Prisma.CategoryCreateInput) => {
  await prisma.category.create({
    data: category,
  });
};

export const updateCategory = async (category: Prisma.CategoryCreateInput) => {
  await prisma.category.update({
    data: category,
    where: { id: category.id },
  });
};

export const getCategory = async ({
  id,
  name,
  slug,
}: Prisma.CategoryCreateInput) => {
  const existing = await prisma.category.findFirst({
    where: {
      OR: [
        { id },
        { name: { equals: name, mode: "insensitive" } },
        { slug: { equals: slug, mode: "insensitive" } },
      ],
    },
    select: { id: true, name: true, slug: true },
  });
  return existing;
};
