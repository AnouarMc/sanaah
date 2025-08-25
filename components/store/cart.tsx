"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks";
import toast from "react-hot-toast";
import { Session } from "next-auth";
import getStripe from "@/lib/stripe";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { getDeliveryPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CartItem, DeliveryOption } from "@/types";
import { createCheckoutSession } from "@/actions/checkout";
import QuantitySelector from "@/components/store/quantity-selector";

const Cart = ({ session }: { session: Session | null }) => {
  const [hasMounted, setHasMounted] = useState(false);
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [cartState, setCartState] = useCart();
  const { items: cart, delivery } = cartState;

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const setCartItems = (items: CartItem[]) =>
    setCartState((prev) => ({ ...prev, items }));

  const setDelivery = (option: DeliveryOption) =>
    setCartState((prev) => ({ ...prev, delivery: option }));

  const removeProductFromCart = (product: CartItem) => {
    setCartItems(cart.filter((p) => p.id !== product.id));
  };

  const handleCheckout = async () => {
    try {
      if (!session) {
        router.push("/sign-in?redirect=checkout");
        return;
      }

      setLoading(true);
      const { success, sessionId, error } = await createCheckoutSession({
        cart: cart.map(({ id, quantity }) => ({ id, quantity })),
        delivery,
      });

      if (!success) {
        toast.error(error.message);
      } else {
        const stripe = await getStripe();
        const { error } = await stripe!.redirectToCheckout({ sessionId });
        if (error) {
          throw error;
        }
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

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
                    maxValue={product.stock}
                    quantity={product.quantity}
                    onChange={(newQty) => {
                      setCartItems(
                        cart.map((p) =>
                          p.id === product.id ? { ...p, quantity: newQty } : p
                        )
                      );
                    }}
                  />
                </div>

                <div className="uppercase grid grid-cols-[1fr_2fr]">
                  <span className="text-sm">Total</span>
                  <p className="text-sm font-bold">
                    ${product.discountPrice || product.price * product.quantity}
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
                <span className="text-xs uppercase whitespace-nowrap">
                  {cart.length} {cart.length > 1 ? "items" : "item"}
                </span>
                <span className="text-right text-sm font-bold">${price}</span>
              </div>

              <div className="grid grid-cols-[1fr_3fr] gap-x-5 gap-y-2 items-center col-span-2">
                <span className="text-xs uppercase">delivery</span>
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
                <span className="col-start-2 text-sm justify-self-end font-bold uppercase">
                  {`$${deliveryPrice}`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <span className="text-xs uppercase">total</span>
              <span className="text-right text-sm font-bold">
                ${price + deliveryPrice}
              </span>
            </div>

            <Button
              loading={loading}
              disabled={loading}
              onClick={() => handleCheckout()}
              className="w-full"
            >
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
    <div className="flex flex-col gap-4 items-center justify-center mt-12">
      <ShoppingCart size={64} />
      <h1 className="text-xl text-gray-600">Your cart is empty</h1>
      <Link
        href="/shop/all"
        className="bg-primary text-white rounded-md font-medium px-4 py-2"
      >
        Continue Shopping
      </Link>
    </div>
  );
};
