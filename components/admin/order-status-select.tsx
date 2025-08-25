"use client";

import toast from "react-hot-toast";
import { Loader2, MoreVertical } from "lucide-react";
import { OrderStatus } from "@prisma/client";
import { useOnClickOutside } from "usehooks-ts";
import { RefObject, useRef, useState } from "react";
import { modifyOrderStatus } from "@/actions/admin/order";
import { useRouter } from "next/navigation";

const statuses: OrderStatus[] = ["PENDING", "SHIPPED", "CANCELED", "REFUNDED"];

interface Props {
  id: string;
  currentStatus: OrderStatus;
}

const OrderStatusSelect = ({ id, currentStatus }: Props) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef as RefObject<HTMLDivElement>, () =>
    setDropdownOpen(false)
  );

  const handleStatusChange = async (status: OrderStatus) => {
    try {
      setLoading(true);
      setDropdownOpen(false);
      const { success, error } = await modifyOrderStatus(id, status);
      if (success) {
        router.refresh();
        toast.success(`Order marked as ${status}`);
      } else if (error) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex justify-end relative self-center"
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
        {loading ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <MoreVertical size={18} />
        )}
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
  );
};

export default OrderStatusSelect;
