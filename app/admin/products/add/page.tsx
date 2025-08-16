import { auth } from "@/auth";
import { getSizes } from "@/db/size";
import { Role } from "@prisma/client";
import { getColors } from "@/db/color";
import { redirect } from "next/navigation";
import { getCategories } from "@/db/category";
import AddProduct from "@/components/admin/add-product";

export default async function AddProductPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const categories = await getCategories();
  const colors = await getColors();
  const sizes = await getSizes();

  return <AddProduct categories={categories} sizes={sizes} colors={colors} />;
}
