"use client";

import { useCart } from "@/hooks";
import { useEffect } from "react";

export default function PostCheckoutPage() {
  const [, setCart] = useCart();

  useEffect(() => {
    setCart({ delivery: "standard", items: [] });
  }, [setCart]);

  return <div>Thanks for buying</div>;
}
