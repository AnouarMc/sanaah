import { OrderProduct } from "@/schemas";
import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import { DeliveryOption } from "@/components/store/cart";
import { EXPRESS_DELIVERY_PRICE, STANDARD_DELIVERY_PRICE } from "@/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function compareCartProducts(p1: OrderProduct, p2: OrderProduct) {
  const { quantity: _, ...product1 } = p1;
  const { quantity: __, ...product2 } = p2;
  return JSON.stringify(product1) === JSON.stringify(product2);
}

export const getDeliveryPrice = (method: DeliveryOption) => {
  if (method === "express") {
    return EXPRESS_DELIVERY_PRICE;
  }
  return STANDARD_DELIVERY_PRICE;
};
