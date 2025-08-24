import dayjs from "dayjs";
import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import { CartItem, DeliveryOption } from "@/types";
import { EXPRESS_DELIVERY_PRICE, STANDARD_DELIVERY_PRICE } from "@/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function compareCartProducts(p1: CartItem, p2: CartItem) {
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

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and") // replace & with "and"
    .replace(/\s+/g, "-") // replace spaces with -
    .replace(/[^a-z0-9-]/g, "") // remove non-alphanumeric carachters
    .replace(/-+/g, "-") // collapse multiple -
    .replace(/^-|-$/g, ""); // trim - from start/end
}

export const formatOrderDate = (date: string | Date) => {
  const d = dayjs(date);

  if (d.isSame(dayjs(), "day")) {
    return `Today at ${d.format("h:mm a")}`;
  }

  if (d.isSame(dayjs().subtract(1, "day"), "day")) {
    return `Yesterday at ${d.format("h:mm a")}`;
  }

  return d.format("MMM D [at] h:mm a");
};
