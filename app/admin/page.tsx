import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { getAdminProducts } from "@/db/product";
import AdminProducts from "@/components/admin/products";

export default async function ProductsPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const products = await getAdminProducts();

  return <AdminProducts products={products} />;
}
