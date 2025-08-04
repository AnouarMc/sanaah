"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductWithMeta } from "@/db/product";
import ProductRow from "@/components/admin/product-row";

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
    <div className="min-h-screen">
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <h1 className="text-xl font-semibold text-gray-900">Products</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-primary text-white px-4 py-2 font-medium"
        >
          Add product
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 mx-6 mt-4">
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

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-5 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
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
      </div>
    </div>
  );
}
