import { prisma } from "@/db";

export const getFeaturedProducts = async () => {
  return await prisma.featuredProducts.findMany({});
};

export const getProductBySlug = async (slug: string) => {
  return await prisma.product.findUnique({
    where: { slug },
    include: {
      availableColors: true,
      productSizes: true,
    },
  });
};
