"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Heart, Package, UserRound } from "lucide-react";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div>
      <div className="hidden md:grid grid-cols-[1fr_3fr] gap-x-4 min-h-screen">
        <div className="shadow-md bg-[#f8f6f1] border border-gray-300 min-w-56">
          <div className="flex flex-col">
            <Link
              href="/customer/account"
              className={cn(
                "flex items-center gap-2 px-2 py-3 hover:bg-gray-200",
                {
                  "bg-gray-200 font-semibold": pathname === "/customer/account",
                }
              )}
            >
              <UserRound size={18} />
              <span>Your account</span>
            </Link>
            <Link
              href="/customer/orders"
              className={cn(
                "flex items-center gap-2 px-2 py-3 hover:bg-gray-200",
                { "bg-gray-200 font-semibold": pathname === "/customer/orders" }
              )}
            >
              <Package size={18} /> Your orders
            </Link>
          </div>
        </div>
        <div className="shadow-md bg-[#f8f6f1] border border-gray-300">
          {children}
        </div>
      </div>

      <div className="md:hidden">{children}</div>
    </div>
  );
}
