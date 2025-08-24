"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { MoreVertical } from "lucide-react";
import { OrderStatus } from "@prisma/client";
import { useOnClickOutside } from "usehooks-ts";
import { OrderWithItemCount } from "@/db/order";
import { cn, formatOrderDate } from "@/lib/utils";
import { useState, useRef, RefObject } from "react";
import { modifyOrderStatus } from "@/actions/admin/order";

const statuses: OrderStatus[] = ["PENDING", "SHIPPED", "CANCELED", "REFUNDED"];

const OrderRow = ({ order }: { order: OrderWithItemCount }) => {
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
      const { success, error } = await modifyOrderStatus(order.id, status);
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
              "bg-amber-600": currentStatus === OrderStatus.PENDING,
              "bg-green-600": currentStatus === OrderStatus.SHIPPED,
              "bg-red-600": currentStatus === OrderStatus.CANCELED,
              "bg-blue-600": currentStatus === OrderStatus.REFUNDED,
            }
          )}
        >
          {currentStatus}
        </div>

        <div>
          {order._count.orderItems}{" "}
          {order._count.orderItems > 1 ? "Items" : "Item"}
        </div>

        <div
          className="flex justify-end absolute sm:static top-4 right-4"
          ref={dropdownRef}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="p-2 rounded hover:bg-gray-100"
            onClick={(e) => {
              e.preventDefault();
              setDropdownOpen((prev) => !prev);
            }}
            disabled={loading}
          >
            <MoreVertical size={18} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-40 bg-white border border-gray-200 rounded shadow-md z-10">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleStatusChange(status);
                  }}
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
    </Link>
  );
};

export default OrderRow;
