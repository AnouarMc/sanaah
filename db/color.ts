import { prisma } from "@/db";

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
