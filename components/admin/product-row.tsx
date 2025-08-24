"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { MoreVertical } from "lucide-react";
import { ProductWithMeta } from "@/db/product";
import { Button } from "@/components/ui/button";
import { useOnClickOutside } from "usehooks-ts";
import { useState, useRef, RefObject } from "react";
import { deleteProduct } from "@/actions/admin/product";

export default function ProductRow({ product }: { product: ProductWithMeta }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef as RefObject<HTMLDivElement>, () =>
    setDropdownOpen(false)
  );

  const handleDelete = async () => {
    try {
      setLoading(true);
      const { success, error } = await deleteProduct(product.id);
      if (!success && error) {
        toast.error(error?.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="px-6 py-4">
        <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(200px,1fr)_1fr_1fr_1fr_36px] sm:items-center sm:gap-4">
          <div className="flex items-center gap-3">
            <Image
              width={40}
              height={40}
              src={product.images[0]}
              alt={product.name}
              className="w-10 h-10 rounded-md object-cover bg-gray-100"
            />
            <span className="text-sm font-medium text-gray-900">
              {product.name}
            </span>
          </div>

          <div>
            <span
              className={cn(
                "inline-flex px-2 py-1 text-xs font-medium rounded-full",
                product.status === "Active"
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-600"
              )}
            >
              {product.status}
            </span>
          </div>
          <div
            className={cn(
              "text-sm",
              product.inventory === 0 ? "text-red-600" : "text-gray-900"
            )}
          >
            {product.inventory} in stock
          </div>
          <div className="text-sm text-gray-900">{product.category}</div>
          <div className="relative flex justify-end">
            <div ref={dropdownRef}>
              <button
                className="p-2 rounded hover:bg-gray-100"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <MoreVertical size={18} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-32 bg-white border border-gray-200 rounded shadow-md z-10">
                  <Link
                    href={`/admin/products/${product.slug}/edit`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setShowConfirm(true);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Delete product
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete{" "}
              <span className="font-medium">{product.name}</span>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                disabled={loading}
              >
                Cancel
              </button>

              <Button
                loading={loading}
                disabled={loading}
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
