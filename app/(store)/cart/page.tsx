import { auth } from "@/auth";
import Cart from "@/components/store/cart";

export default async function CartPage() {
  const session = await auth();
  return <Cart session={session} />;
}
