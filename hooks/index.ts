import { OrderProduct } from "@/schemas";
import { useLocalStorage } from "usehooks-ts";

export const useCart = () => {
  return useLocalStorage<OrderProduct[]>("sanaah-cart", []);
};
