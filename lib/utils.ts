import { OrderProduct } from "@/schemas";
import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function compareCartProducts(p1: OrderProduct, p2: OrderProduct) {
  const { quantity: _, ...product1 } = p1;
  const { quantity: __, ...product2 } = p2;
  return JSON.stringify(product1) === JSON.stringify(product2);
}
