import { auth } from "@/auth";
import { prisma } from "@/db";

export type OrderItem = Awaited<ReturnType<typeof getOrders>>[number];

export const getOrders = async () => {
  const user = (await auth())?.user;

  if (!user) return [];

  const items = await prisma.orderItem.findMany({
    where: {
      order: {
        userId: user.id,
      },
    },
    include: {
      order: true,
      variant: {
        include: {
          product: true,
          color: true,
          size: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return items;
};
