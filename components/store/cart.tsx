"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks";
import toast from "react-hot-toast";
import getStripe from "@/lib/stripe";
import { OrderProduct } from "@/schemas";
import { useEffect, useState } from "react";
import Button from "@/components/ui/button";
import { getDeliveryPrice } from "@/lib/utils";
import { createCheckoutSession } from "@/actions/checkout";
import QuantitySelector from "./quantity-selector";

export type DeliveryOption = "standard" | "express";

const Cart = () => {
  const [hasMounted, setHasMounted] = useState(false);

  const [cart, setCart] = useCart();
  const [delivery, setDelivery] = useState<DeliveryOption>("standard");

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const removeProductFromCart = (product: OrderProduct) => {
    setCart(cart.filter((p) => p.id !== product.id));
  };

  const handleCheckout = async () => {};

  if (!hasMounted) return null;

  if (cart.length === 0) return <EmptyCart />;

  const deliveryPrice = getDeliveryPrice(delivery);
  const price = cart.reduce(
    (a, b) => a + b.quantity * (b.discountPrice || b.price),
    0
  );

  return (
    <>
      <div className="flex flex-col md:flex-row md:justify-between gap-16">
        <div className="space-y-20">
          {cart.map((product) => (
            <div
              key={product.id}
              className="grid sm:grid-cols-[1fr_2fr] items-start gap-8"
            >
              <div className="relative h-full aspect-video sm:aspect-auto">
                <Image
                  fill
                  src={product.imageUrl}
                  alt={product.name}
                  className="object-contain object-top"
                />
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-[2fr_1fr]">
                  <h3 className="uppercase text-xs">{product.name}</h3>
                  <button
                    onClick={() => removeProductFromCart(product)}
                    className="cursor-pointer uppercase text-xs"
                  >
                    Remove
                  </button>
                </div>

                <div className="uppercase grid grid-cols-[1fr_2fr] items-center gap-y-2">
                  <span className="text-xs text-gray-600">Color</span>
                  <span className="text-sm font-bold">{product.color}</span>
                  <span className="text-xs text-gray-600">Size</span>
                  <span className="text-sm font-bold">{product.size}</span>
                  <span className="text-xs text-gray-600">Quantity</span>
                  <QuantitySelector
                    quantity={product.quantity}
                    onChange={(newQty) => {
                      setCart((prev) =>
                        prev.map((p) =>
                          p.id === product.id ? { ...p, quantity: newQty } : p
                        )
                      );
                    }}
                  />
                </div>

                <div className="uppercase grid grid-cols-[1fr_2fr]">
                  <span className="text-sm">Total</span>
                  <p className="text-sm font-bold">
                    ${product.price * product.quantity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="md:flex md:justify-end">
          <div className="space-y-8">
            <h3 className="uppercase">Order overview</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-[1fr_3fr] gap-24 items-center">
                <span className="text-xs uppercase text-inherit whitespace-nowrap">
                  {cart.length} {cart.length > 1 ? "items" : "item"}
                </span>
                <span className="text-right text-sm font-bold text-inherit">
                  ${price}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_3fr] gap-x-5 gap-y-2 items-center col-span-2">
                <span className="text-xs uppercase text-inherit">delivery</span>
                <div className="flex gap-8 place-self-end">
                  <span
                    onClick={() => setDelivery("standard")}
                    className={`cursor-pointer text-sm font-bold uppercase ${
                      delivery === "standard" ? "underline" : ""
                    }`}
                  >
                    Standard
                  </span>

                  <span
                    onClick={() => setDelivery("express")}
                    className={`cursor-pointer text-sm font-bold uppercase ${
                      delivery === "express" ? "underline" : ""
                    }`}
                  >
                    Express
                  </span>
                </div>
                <span className="col-start-2 text-sm  justify-self-end font-bold uppercase text-inherit">
                  {`$${deliveryPrice}`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <span className="text-xs uppercase text-inherit">total</span>
              <span className="text-right text-sm font-bold text-inherit">
                ${price + deliveryPrice}
              </span>
            </div>

            <Button className="rounded-none" onClick={() => handleCheckout()}>
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

const EmptyCart = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-20 h-[calc(100vh-5.5rem)] md:h-[calc(100vh-7.5rem)] lg:h-[calc(100vh-18rem)]">
      <h1 className="uppercase">Your cart is empty</h1>
      <Link href="/shop/all">Continue Shopping</Link>
    </div>
  );
};
