"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cog, Heart, Package, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div>
      <div className="hidden md:grid grid-cols-[1fr_3fr] gap-x-4 min-h-screen">
        <div className="shadow-md bg-[#f8f6f1] border border-gray-300 min-w-56">
          <div className="flex flex-col">
            <Link
              href="/customer"
              className={cn(
                "flex items-center gap-2 px-2 py-3 hover:bg-gray-200",
                {
                  "bg-gray-200 font-semibold": pathname === "/customer",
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
                {
                  "bg-gray-200 font-semibold": pathname === "/customer/orders",
                }
              )}
            >
              <Package size={18} /> Your orders
            </Link>

            <Link
              href="/customer/wishlist"
              className={cn(
                "flex items-center gap-2 px-2 py-3 hover:bg-gray-200",
                {
                  "bg-gray-200 font-semibold":
                    pathname === "/customer/wishlist",
                }
              )}
            >
              <Heart size={18} /> Your wishlist
            </Link>
            <Link
              href="/customer/account"
              className={cn(
                "flex items-center gap-2 px-2 py-3 hover:bg-gray-200",
                {
                  "bg-gray-200 font-semibold": pathname === "/customer/account",
                }
              )}
            >
              <Cog size={18} /> Manage your account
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
