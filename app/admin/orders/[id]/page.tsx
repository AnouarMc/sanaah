import { getOrderById } from "@/db/order";
import { notFound } from "next/navigation";
import { cn, formatOrderDate } from "@/lib/utils";
import OrderStatusSelect from "@/components/admin/order-status-select";
import { OrderStatus } from "@prisma/client";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailsPage({ params }: Props) {
  const { id } = await params;

  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-baseline gap-2">
          <h1 className="font-semibold text-gray-900 text-3xl">
            #{order.orderNumber}{" "}
            <span className="text-base font-normal">
              {formatOrderDate(order.createdAt)}
            </span>
          </h1>
          <div
            className={cn(
              "text-white font-medium text-xs rounded-xs px-1 py-0.5 max-w-max float-right",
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
        </div>
      </div>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-4 items-start">
        <div className="bg-white rounded-xl border border-gray-300 p-4 space-y-4 divide-y">
          {order.orderItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row gap-4 pb-4 last:pb-0 relative"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md"
              />

              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{item.name}</h3>

                <p className="text-sm text-gray-600">
                  {item.size} / {item.color}
                </p>

                <p className="text-xs text-gray-500">
                  category: {item.variant.product.category.name}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-700">
                  ${item.price.toFixed(2)} × {item.quantity}
                </p>
                <p className="font-medium text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              <div className="absolute top-0 right-0 sm:static">
                <OrderStatusSelect id={order.id} currentStatus={order.status} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-300 p-4 space-y-2">
          <h2 className="font-semibold text-lg mb-2">Customer</h2>
          <div>
            <span className="font-medium">Name</span>
            <div className="text-sm text-gray-700">{order.customerName}</div>
          </div>

          <div>
            <span className="font-medium">Phone</span>
            <div className="text-sm text-gray-700">{order.customerPhone}</div>
          </div>

          {(() => {
            const address = order.address as any;
            return (
              <div>
                <span className="font-medium">Shipping Address</span>
                <div className="mt-1 text-sm text-gray-700">
                  {address.line1 && <div>{address.line1}</div>}
                  {address.line2 && <div>{address.line2}</div>}
                  <div>
                    {[address.city, address.state, address.postal_code]
                      .filter(Boolean)
                      .join(", ")}
                  </div>
                  {address.country && <div>{address.country}</div>}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
