"use client";

import Link from "next/link";
import { OrderStatus } from "@prisma/client";
import { OrderWithItemCount } from "@/db/order";
import { cn, formatOrderDate } from "@/lib/utils";
import OrderStatusSelect from "@/components/admin/order-status-select";
import { useState } from "react";

const OrderRow = ({ order }: { order: OrderWithItemCount }) => {
  const [currentStatus, setCurrentStatus] = useState(order.status);

  return (
    <Link
      className="px-6 py-8 sm:py-4 block hover:bg-gray-50 transition relative"
      href={`/admin/orders/${order.id}`}
    >
      <div className="grid grid-cols-2 sm:grid-cols-[repeat(6,1fr)_36px] gap-4 items-center text-sm font-medium">
        <div className="col-span-2 sm:col-span-1">
          <span className="sm:hidden">Order</span> #{order.orderNumber}
        </div>
        <div className="hidden sm:block">
          {formatOrderDate(order.createdAt)}
        </div>
        <div>{order.customerName}</div>
        <div>${order.total}</div>
        <div
          className={cn(
            "text-white font-medium text-xs rounded-xs px-1 py-0.5 max-w-max",
            {
              "bg-amber-600": order.status === OrderStatus.PENDING,
              "bg-green-600": order.status === OrderStatus.SHIPPED,
              "bg-red-600": order.status === OrderStatus.CANCELED,
              "bg-blue-600": order.status === OrderStatus.REFUNDED,
            }
          )}
        >
          {order.status}
        </div>
        <div>
          {order._count.orderItems}{" "}
          {order._count.orderItems > 1 ? "Items" : "Item"}
        </div>
        <div className="absolute top-4 right-4 sm:static">
          <OrderStatusSelect id={order.id} currentStatus={currentStatus} />
        </div>
      </div>
    </Link>
  );
};

export default OrderRow;
