"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Logo2 } from "@/components/icons/logo";
import {
  Group,
  LogOut,
  Menu,
  Package,
  Palette,
  Ruler,
  Tag,
} from "lucide-react";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin/orders", label: "Orders", icon: Package },
  { href: "/admin", label: "Products", icon: Tag },
  { href: "/admin/categories", label: "Categories", icon: Group },
  { href: "/admin/colors", label: "Colors", icon: Palette },
  { href: "/admin/sizes", label: "Sizes", icon: Ruler },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="h-screen">
      <header className="h-14 bg-primary flex gap-2 items-center justify-between md:justify-start px-4 sticky top-0">
        <button onClick={() => setOpen(!open)}>
          <Menu className="md:hidden text-white" />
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
        <div className="flex flex-col gap-1 px-2 py-4">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 font-semibold text-sm rounded-sm py-1 px-2 mx-2 transition",
                pathname === href
                  ? "bg-primary text-white"
                  : "hover:bg-gray-300 text-gray-900"
              )}
              onClick={() => setOpen(false)}
            >
              <Icon size={16} /> {label}
            </Link>
          ))}

          <button
            className="cursor-pointer flex items-center gap-2 font-semibold text-sm rounded-sm py-1 px-2 mx-2 transition hover:bg-gray-300 text-gray-900"
            onClick={() => signOut()}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </div>

      <div className="md:pl-60 h-[calc(100%-56px)] overflow-y-auto [scrollbar-width:thin] pt-4 pb-8">
        {children}
      </div>
    </div>
  );
}
