"use client";

import Link from "next/link";
import { useCart } from "@/hooks";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";

const CartLink = () => {
  const [cart] = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Link className="relative uppercase" href="/cart">
      <ShoppingCart size={18} />
      {cart.items.length > 0 && mounted && (
        <div className="size-1.5 bg-primary rounded-full absolute left-full -top-0.5" />
      )}
    </Link>
  );
};

export default CartLink;
