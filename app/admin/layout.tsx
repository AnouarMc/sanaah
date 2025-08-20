"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo2 } from "@/components/icons/logo";
import { Group, Menu, Package, Palette, Ruler, Tag } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen">
      <header className="h-14 bg-primary flex gap-2 items-center px-4 sticky top-0">
        <button onClick={() => setOpen(!open)}>
          <Menu className="md:hidden" />
        </button>
        <Link href="/admin" className="">
          <Logo2 className="h-8 fill-background" />
        </Link>
      </header>

      <div
        onClick={() => setOpen(false)}
        className={cn("fixed top-14 inset-x-0 bottom-0 transition md:hidden", {
          "pointer-events-auto bg-black/40": open,
          "pointer-events-none bg-transparent": !open,
        })}
      />

      <div
        className={cn(
          "bg-[#eae8e3] fixed left-0 -translate-x-full min-w-60 h-[calc(100%-56px)] md:translate-x-0 transition",
          { "translate-x-0": open }
        )}
      >
        <div className="flex flex-col p-2">
          <Link
            href="/admin"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Tag size={16} /> Products
          </Link>
          <Link
            href="/admin/orders"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Package size={16} /> Orders
          </Link>
          <Link
            href="/admin/categories"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Group size={16} /> Categories
          </Link>

          <Link
            href="/admin/colors"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Palette size={16} /> Colors
          </Link>

          <Link
            href="/admin/sizes"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Ruler size={16} /> Sizes
          </Link>
        </div>
      </div>

      <div className="md:pl-60 h-[calc(100%-56px)] overflow-y-auto [scrollbar-width:thin]">
        {children}
      </div>
    </div>
  );
}
