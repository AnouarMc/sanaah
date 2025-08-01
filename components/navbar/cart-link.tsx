"use client";

import Link from "next/link";
import { useCart } from "@/hooks";

const CartLink = () => {
  const [cart] = useCart();

  return (
    <Link className="relative uppercase" href="/cart">
      CART
      {cart.items.length > 0 && (
        <div className="size-1.5 bg-primary rounded-full absolute left-full -top-0.5" />
      )}
    </Link>
  );
};

export default CartLink;
