import { auth } from "@/auth";
import { getSizes } from "@/db/size";
import { Role } from "@prisma/client";
import { getColors } from "@/db/color";
import { getCategories } from "@/db/category";
import { notFound, redirect } from "next/navigation";
import EditProduct from "@/components/admin/edit-product";
import { getProductBySlug } from "@/db/product";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const [categories, colors, sizes] = await Promise.all([
    getCategories(),
    getColors(),
    getSizes(),
  ]);

  return (
    <EditProduct
      product={product}
      categories={categories}
      sizes={sizes}
      colors={colors}
    />
  );
}
