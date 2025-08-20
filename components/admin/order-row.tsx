"use client";

import { Order, OrderStatus } from "@prisma/client";
import { MoreVertical } from "lucide-react";
import { useOnClickOutside } from "usehooks-ts";
import { useState, useRef, RefObject } from "react";
import { updateOrderStatus } from "@/actions/admin/order";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

interface Props {
  order: Omit<Order, "createdAt" | "updatedAt">;
}

const statuses: OrderStatus[] = ["PENDING", "SHIPPED", "CANCELED", "REFUNDED"];

const OrderRow = ({ order }: Props) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(order.status);

  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef as RefObject<HTMLDivElement>, () =>
    setDropdownOpen(false)
  );

  const handleStatusChange = async (status: OrderStatus) => {
    try {
      setLoading(true);
      const { success, error } = await updateOrderStatus(order.id, status);
      if (success) {
        setCurrentStatus(status);
        toast.success(`Order marked as ${status}`);
      } else if (error) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
      setDropdownOpen(false);
    }
  };

  return (
    <div className="px-6 py-4">
      <div className="grid grid-cols-5 gap-4 items-center">
        <div className="text-sm font-medium text-gray-900">{order.id}</div>
        <div className="text-sm">{order.customerPhone}</div>
        <div className="text-sm">{order.total} USD</div>

        <div
          className={cn(
            "text-white font-medium text-xs px-1 py-0.5 max-w-max",
            {
              "bg-amber-600": currentStatus === OrderStatus.PENDING,
              "bg-green-600": currentStatus === OrderStatus.SHIPPED,
              "bg-red-600": currentStatus === OrderStatus.CANCELED,
              "bg-blue-600": currentStatus === OrderStatus.REFUNDED,
            }
          )}
        >
          {currentStatus}
        </div>

        <div className="relative flex justify-end" ref={dropdownRef}>
          <button
            className="p-2 rounded hover:bg-gray-100"
            onClick={() => setDropdownOpen((prev) => !prev)}
            disabled={loading}
          >
            <MoreVertical size={18} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-40 bg-white border border-gray-200 rounded shadow-md z-10">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  disabled={loading || status === currentStatus}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderRow;
