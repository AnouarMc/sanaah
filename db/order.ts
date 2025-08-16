import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

type CreateOrderParams = Omit<Prisma.OrderCreateInput, "orderItems"> & {
  orderItems: Prisma.OrderItemCreateWithoutOrderInput[];
};

export const createOrder = async (orderData: CreateOrderParams) => {
  return await prisma.order.create({
    data: {
      ...orderData,
      orderItems: {
        create: orderData.orderItems,
      },
    },
  });
};

export const getOrders = async () => {
  return await prisma.order.findMany({
    orderBy: [{ createdAt: "desc" }],
  });
};
