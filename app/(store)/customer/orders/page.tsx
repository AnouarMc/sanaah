import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { getOrders } from "@/actions/order";
import { OrderStatus } from "@prisma/client";
import type { OrderItem } from "@/actions/order";
import ClearCartOnPostCheckout from "@/components/store/clear-cart";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

export default async function OrdersPage() {
  const orderItems = await getOrders();

  return (
    <div>
      <h1 className="font-semibold text-gray-900 p-4">Orders</h1>
      <div className="w-full border-b" />
      {orderItems.length === 0 && (
        <div className="flex flex-col items-center py-12">
          <EmptyStateIcon />
          <p className="font-medium">Your orders will show here</p>
        </div>
      )}

      {orderItems.length !== 0 && (
        <div className="pt-4 pb-8 px-4 space-y-4">
          {orderItems.map((item) => (
            <OrderItem key={item.id} item={item} />
          ))}
        </div>
      )}

      <ClearCartOnPostCheckout />
    </div>
  );
}

const OrderItem = ({ item }: { item: OrderItem }) => {
  return (
    <div className="border border-gray-300 p-4 rounded-md">
      <article className="flex gap-4">
        <div>
          <Image
            src={item.imageUrl || item.variant.product.images[0]}
            width={96}
            height={96}
            alt={item.name}
            className="object-cover aspect-square min-w-24 w-24"
          />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="font-medium">{item.name}</h2>
            <p className="text-sm text-gray-600">
              {item.variant.color.name} / {item.variant.size.name}
            </p>
            <p className="text-sm text-gray-500">
              Quantity: {item.quantity} • ${item.price}
            </p>
          </div>

          <div>
            <span
              className={cn(
                "text-white font-medium rounded-xs text-xs px-1 py-0.5",
                {
                  "bg-amber-600": item.order.status === OrderStatus.PENDING,
                  "bg-green-600": item.order.status === OrderStatus.SHIPPED,
                  "bg-red-600": item.order.status === OrderStatus.CANCELED,
                  "bg-blue-600": item.order.status === OrderStatus.REFUNDED,
                }
              )}
            >
              {item.order.status}
            </span>
          </div>
        </div>
      </article>
    </div>
  );
};
