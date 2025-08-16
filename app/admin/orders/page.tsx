import { auth } from "@/auth";
import { Tag } from "lucide-react";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { getOrders } from "@/db/order";
import OrderRow from "@/components/admin/order-row";

export default async function OrdersPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const orders = await getOrders();

  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <h1 className="text-xl font-semibold text-gray-900">Orders</h1>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 mx-6 mt-4">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-5 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div>Order ID</div>
              <div>Phone</div>
              <div>Total</div>
              <div>Status</div>
              <div></div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {orders.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
