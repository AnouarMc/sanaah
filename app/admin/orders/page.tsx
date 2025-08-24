import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { Package } from "lucide-react";
import { getOrders } from "@/db/order";
import { redirect } from "next/navigation";
import OrderRow from "@/components/admin/order-row";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

export default async function OrdersPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const orders = await getOrders();

  return (
    <div>
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Package size={16} />
          <h1 className="font-semibold text-gray-900">Orders</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-300 mx-6 mt-4">
        {orders.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <EmptyStateIcon />
            <p className="font-medium">Your orders will show here</p>
          </div>
        )}

        {orders.length !== 0 && (
          <div>
            <div className="px-6 py-4 bg-gray-50 rounded-t-xl border-b hidden sm:block">
              <div className="grid grid-cols-[repeat(6,1fr)_36px] gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div>Order</div>
                <div>Date</div>
                <div>Customer</div>
                <div>Total</div>
                <div>Status</div>
                <div>Items</div>
                <div></div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
