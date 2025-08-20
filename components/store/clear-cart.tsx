"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/hooks";

const ClearCartOnPostCheckout = () => {
  const searchParams = useSearchParams();
  const [_, setCartState] = useCart();

  useEffect(() => {
    if (searchParams.get("postcheckout") !== null) {
      setCartState({
        items: [],
        delivery: "standard",
      });
    }
  }, [searchParams]);

  return null;
};

export default ClearCartOnPostCheckout;
