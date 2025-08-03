"use client";

import Link from "next/link";
import { User } from "next-auth";
import { useOnClickOutside } from "usehooks-ts";
import { RefObject, useRef, useState } from "react";
import { Heart, Package, UserRound, UserRoundCheck } from "lucide-react";
import { signOut } from "next-auth/react";

const UserButton = ({ user }: { user?: User }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(dropdownRef as RefObject<HTMLDivElement>, () =>
    setOpen(false)
  );

  const handleSignout = async () => {
    await signOut();
    setOpen(false);
  };

  return (
    <div>
      <div className="hidden md:block relative" ref={dropdownRef}>
        <button className="cursor-pointer" onClick={() => setOpen(!open)}>
          {user ? <UserRoundCheck size={18} /> : <UserRound size={18} />}
        </button>

        {open && (
          <div className="w-48 absolute top-8 right-0 flex flex-col bg-[#f8f6f1] shadow-md z-50">
            {!user && (
              <div className="p-4 w-full flex border-b border-gray-300">
                <Link
                  href="/sign-in"
                  className="text-center cursor-pointer text-sm font-medium bg-primary hover:bg-primary/95 transition text-white py-2 w-full"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Link>
              </div>
            )}
            <Link
              href="/customer/account"
              className="flex gap-2 items-center hover:bg-gray-200 px-4 py-2 transition"
              onClick={() => setOpen(false)}
            >
              <UserRound size={16} />
              Account
            </Link>
            <Link
              href="/customer/orders"
              className="flex gap-2 items-center hover:bg-gray-200 px-4 py-2 transition"
              onClick={() => setOpen(false)}
            >
              <Package size={16} />
              Orders
            </Link>
            <Link
              href="/customer/wishlist"
              className="flex gap-2 items-center hover:bg-gray-200 px-4 py-2 transition"
              onClick={() => setOpen(false)}
            >
              <Heart size={18} />
              Wishlist
            </Link>

            {user && (
              <div className="p-2 w-full flex justify-center border-t border-gray-300">
                <button
                  className="cursor-pointer uppercase hover:bg-primary/15 transition font-medium px-4 py-2 text-center text-primary"
                  onClick={() => handleSignout()}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="md:hidden">
        <Link href="/customer">
          {user ? <UserRoundCheck size={18} /> : <UserRound size={18} />}
        </Link>
      </div>
    </div>
  );
};

export default UserButton;
