import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

type CreateOrderParams = Omit<Prisma.OrderCreateInput, "orderItems"> & {
  orderItems: Prisma.OrderItemCreateWithoutOrderInput[];
};

export async function createOrder(orderData: CreateOrderParams) {
  return prisma.order.create({
    data: {
      ...orderData,
      orderItems: {
        create: orderData.orderItems,
      },
    },
  });
}
