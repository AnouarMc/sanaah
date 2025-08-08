import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

export const getColors = async () => {
  return await prisma.color.findMany({
    select: {
      id: true,
      name: true,
      value: true,
    },
  });
};

export const removeColor = async (colorId: string) => {
  await prisma.color.delete({
    where: {
      id: colorId,
    },
  });
};

export const countVariantsByColor = (colorId: string) => {
  return prisma.productVariant.count({
    where: {
      colorId,
    },
  });
};

export const createColor = async (params: Prisma.ColorCreateInput) => {
  await prisma.color.create({
    data: params,
  });
};

export const getColor = async ({
  id,
  name,
  value,
}: Prisma.ColorCreateInput) => {
  return await prisma.color.findFirst({
    where: {
      OR: [
        { id },
        { name: { equals: name, mode: "insensitive" } },
        { value: { equals: value, mode: "insensitive" } },
      ],
    },
    select: { id: true, name: true, value: true },
  });
};

export const updateColor = async (color: Prisma.ColorCreateInput) => {
  await prisma.color.update({
    data: color,
    where: { id: color.id },
  });
};
