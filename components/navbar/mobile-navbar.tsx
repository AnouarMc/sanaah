"use client";

import Link from "next/link";
import { User } from "next-auth";
import { Category } from "@prisma/client";
import Logo from "@/components/icons/logo";
import { useEffect, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import CartLink from "@/components/navbar/cart-link";
import UserButton from "@/components/navbar/user-button";

interface Props {
  categories: Omit<Category, "createdAt" | "updatedAt" | "id">[];
  user?: User;
}

const MobileNavbar = ({ categories, user }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
    setSubmenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {};

    document.addEventListener("resize", handleResize);
    return () => document.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex gap-10 items-center md:hidden">
      <button
        className="cursor-pointer uppercase"
        onClick={() => setIsOpen(true)}
      >
        Menu
      </button>

      <CartLink />

      <UserButton user={user} />

      {isOpen && (
        <div className="fixed inset-0 bg-background px-6 z-50">
          <div className="flex justify-between items-center h-20">
            <Link href="/" onClick={closeMenu}>
              <Logo className="md:h-5 md:w-28" />
            </Link>

            <button className="cursor-pointer" onClick={closeMenu}>
              <X size={20} />
            </button>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col gap-6 ">
              <button
                onClick={() => setSubmenuOpen(!submenuOpen)}
                className="cursor-pointer uppercase flex items-center gap-2"
              >
                <span>Shop</span>
                <ChevronRight size={16} />
              </button>

              <Link
                onClick={closeMenu}
                className="cursor-pointer uppercase"
                href="/about"
              >
                About
              </Link>

              <Link
                onClick={closeMenu}
                className="cursor-pointer uppercase"
                href="/contact"
              >
                Contact
              </Link>
            </div>

            {submenuOpen && (
              <div>
                <ul className="flex flex-col gap-6">
                  {categories.map((category) => (
                    <li
                      key={category.path}
                      className="transition-color hover:text-gray-600 relative tracking-wide"
                    >
                      <Link href={`/shop/${category.path}`} onClick={closeMenu}>
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileNavbar;
