"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { Color } from "@prisma/client";
import { MoreVertical } from "lucide-react";
import { useOnClickOutside } from "usehooks-ts";
import { Button } from "@/components/ui/button";
import { deleteColor } from "@/actions/admin/color";
import { useState, useRef, RefObject } from "react";

interface Props {
  color: Omit<Color, "createdAt" | "updatedAt">;
}

const ColorRow = ({ color }: Props) => {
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
      const { success, error } = await deleteColor(color.id);
      if (!success && error) {
        toast.error(error?.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  };

  return (
    <>
      <div className="px-6 py-4">
        <div className="grid grid-cols-5 gap-4 items-center">
          <div className="flex items-center space-x-3">
            <div className="text-sm font-medium text-gray-900">
              {color.name}
            </div>
          </div>
          <div className="text-sm text-gray-700 flex gap-2">
            <div
              className="size-4 border text-gray-400"
              style={{ backgroundColor: color.value }}
            />
            {color.value}
          </div>
          <div></div>
          <div className="relative flex justify-end">
            <div ref={dropdownRef}>
              <button
                className="p-2 rounded hover:bg-gray-100"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="Open actions"
              >
                <MoreVertical size={18} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white border border-gray-200 rounded shadow-md z-10">
                  <Link
                    href={`/admin/colors/${color.id}/edit`}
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
              Delete color
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete{" "}
              <span className="font-medium">{color.name}</span>?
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
};
export default ColorRow;
