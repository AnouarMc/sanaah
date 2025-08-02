import { prisma } from "@/db";

export const getFeaturedProducts = async () => {
  return await prisma.featuredProducts.findMany({});
};

export type Product = Awaited<ReturnType<typeof getProductBySlug>>;
export const getProductBySlug = async (slug: string) => {
  return await prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      description: true,
      images: true,
      productVariants: {
        select: {
          id: true,
          price: true,
          discountPrice: true,
          size: { select: { name: true } },
          color: { select: { name: true, value: true } },
        },
      },
    },
  });
};

export const getProductVariantsByIds = async (variantIds: string[]) => {
  return await prisma.productVariant.findMany({
    include: { product: true, size: true, color: true },
    where: {
      id: {
        in: variantIds,
      },
    },
  });
};

export async function getProducts(category?: string) {
  const isAll = !category || category.toLowerCase() === "all";
  return await prisma.product.findMany({
    where: {
      deleted: false,
      ...(isAll
        ? {}
        : {
            productCategories: {
              some: { path: category },
            },
          }),
    },
    include: {
      productVariants: {
        include: { color: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}
