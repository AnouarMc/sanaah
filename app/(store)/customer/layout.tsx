"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Menu, Package, UserRound } from "lucide-react";

const links = [
  { href: "/customer/account", label: "Your account", icon: UserRound },
  { href: "/customer/orders", label: "Your orders", icon: Package },
];

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-md border border-gray-300 overflow-hidden min-h-[540px] flex flex-col lg:flex-row relative">
      <div className="lg:hidden gap-2 bg-[#eae8e3] px-3 py-2 border-b">
        <button
          onClick={() => setOpen(!open)}
          className="flex gap-2 items-center"
        >
          <Menu size={20} />
          <span className="font-semibold text-sm">
            {links.find((link) => link.href === pathname)?.label}
          </span>
        </button>
      </div>

      <div
        className={cn(
          "w-60 bg-[#eae8e3] py-4 transform transition-transform duration-200 z-20",
          "absolute top-0 bottom-0 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col gap-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 font-semibold text-sm rounded-sm py-1.5 px-3 mx-2 transition",
                pathname === href
                  ? "bg-primary text-white"
                  : "hover:bg-gray-300 text-gray-900"
              )}
              onClick={() => setOpen(false)}
            >
              <Icon size={16} /> {label}
            </Link>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden z-10"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="bg-white grow p-4 relative z-0">{children}</div>
    </div>
  );
}
