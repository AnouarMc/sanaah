import { CartState } from "@/types";
import { useLocalStorage } from "usehooks-ts";

export const useCart = () => {
  return useLocalStorage<CartState>("sanaah-cart", {
    items: [],
    delivery: "standard",
  });
};
