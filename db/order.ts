import { prisma } from "@/db";
import { OrderStatus, Prisma } from "@prisma/client";

type CreateOrderParams = Omit<Prisma.OrderCreateInput, "orderItems"> & {
  orderItems: Prisma.OrderItemCreateWithoutOrderInput[];
};

export const createOrder = async (orderData: CreateOrderParams) => {
  await prisma.order.create({
    data: {
      ...orderData,
      orderItems: {
        create: orderData.orderItems,
      },
    },
  });

  for (const item of orderData.orderItems) {
    await prisma.productVariant.update({
      where: { id: item.variant.connect?.id },
      data: {
        stock: { decrement: item.quantity },
      },
    });
  }
};

export type OrderWithItemCount = Awaited<ReturnType<typeof getOrders>>[number];
export const getOrders = async () => {
  return await prisma.order.findMany({
    orderBy: [{ createdAt: "desc" }],
    select: {
      id: true,
      orderNumber: true,
      customerName: true,
      customerPhone: true,
      total: true,
      status: true,
      createdAt: true,
      _count: {
        select: { orderItems: true },
      },
    },
  });
};

export const getOrderById = async (id: string) => {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      orderItems: {
        include: {
          variant: { include: { product: { include: { category: true } } } },
        },
      },
    },
  });
};

export const updateOrderStatus = async (id: string, status: OrderStatus) => {
  await prisma.order.update({
    data: { status },
    where: { id },
  });
};
