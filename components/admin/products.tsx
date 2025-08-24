"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductWithMeta } from "@/db/product";
import ProductRow from "@/components/admin/product-row";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

const views = ["All", "Active", "Archived"];

export default function AdminProducts({
  products,
}: {
  products: ProductWithMeta[];
}) {
  const [activeView, setActiveView] = useState("All");
  const [filtered, setFiltered] = useState<ProductWithMeta[]>(products);

  useEffect(() => {
    if (activeView === "All") {
      setFiltered(products);
    } else if (activeView === "Active") {
      setFiltered(products.filter((p) => p.status === "Active"));
    } else if (activeView === "Archived") {
      setFiltered(products.filter((p) => p.status === "Archived"));
    }
  }, [activeView, products]);

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between mx-6">
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <h1 className="font-semibold text-gray-900">Products</h1>
        </div>
        <Link
          href="/admin/products/add"
          className="bg-primary text-white text-sm px-3 py-1.5 font-medium rounded"
        >
          Add product
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-300 mx-6 mt-4">
        {products.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <EmptyStateIcon />
            <p className="font-medium">No products found</p>
          </div>
        )}

        {products.length !== 0 && (
          <div>
            <div className="p-4 flex items-center gap-2">
              {views.map((view) => (
                <button
                  key={view}
                  onClick={() => setActiveView(view)}
                  className={cn(
                    "cursor-pointer text-sm font-medium px-2 py-1 rounded-md",
                    { "bg-gray-200": activeView === view }
                  )}
                >
                  {view}
                </button>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-12">
                <EmptyStateIcon />
                <p className="font-medium">Nothing found — change filter</p>
              </div>
            )}

            {filtered.length !== 0 && (
              <div>
                <div className="hidden sm:block px-6 py-4 bg-gray-50 border-y border-gray-200">
                  <div className="grid grid-cols-[minmax(200px,1fr)_1fr_1fr_1fr_36px] gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div>Product</div>
                    <div>Status</div>
                    <div>Inventory</div>
                    <div>Category</div>
                    <div></div>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {filtered.map((product) => (
                    <ProductRow key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
