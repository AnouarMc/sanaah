import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

export const getSizes = async () => {
  return await prisma.size.findMany({
    select: {
      id: true,
      name: true,
    },
  });
};

export const removeSize = async (sizeId: string) => {
  await prisma.size.delete({
    where: {
      id: sizeId,
    },
  });
};

export const countVariantsBySize = (sizeId: string) => {
  return prisma.productVariant.count({
    where: {
      sizeId,
    },
  });
};

export const createSize = async (params: Prisma.SizeCreateInput) => {
  await prisma.size.create({
    data: params,
  });
};

export const getSize = async ({ id, name }: Prisma.SizeCreateInput) => {
  return await prisma.size.findFirst({
    where: {
      OR: [{ id }, { name: { equals: name, mode: "insensitive" } }],
    },
    select: { id: true, name: true },
  });
};

export const updateSize = async (size: Prisma.SizeCreateInput) => {
  await prisma.size.update({
    data: size,
    where: { id: size.id },
  });
};
