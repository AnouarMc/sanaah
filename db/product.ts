import { prisma } from "@/db";

export const getFeaturedProducts = async () => {
  return await prisma.featuredProducts.findMany({});
};
