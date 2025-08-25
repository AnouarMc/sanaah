import { prisma } from "@/db";
import { Prisma } from "@prisma/client";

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
      slug: true,
      categoryId: true,
      productVariants: {
        select: {
          id: true,
          price: true,
          discountPrice: true,
          size: { select: { id: true, name: true } },
          color: { select: { id: true, name: true, value: true } },
          stock: true,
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
  const products = await prisma.product.findMany({
    where: {
      archived: false,
      ...(isAll ? {} : { category: { slug: category } }),
    },
    include: {
      productVariants: {
        include: { color: true, size: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return products.length > 0 ? products : [];
}

export type ProductWithMeta = Awaited<
  ReturnType<typeof getAdminProducts>
>[number];

export async function getAdminProducts() {
  const products = await prisma.product.findMany({
    include: {
      productVariants: true,
      category: true,
    },
  });

  return products.map((product) => {
    const inventory = product.productVariants.reduce(
      (sum, variant) => sum + variant.stock,
      0
    );

    return {
      id: product.id,
      name: product.name,
      images: product.images,
      slug: product.slug,
      archived: product.archived,
      inventory,
      category: product.category.name,
    };
  });
}

export const updateProductArchive = async (
  productId: string,
  archived: boolean
) => {
  await prisma.product.update({
    where: { id: productId },
    data: { archived },
  });
};

export const createProduct = async (
  params: Prisma.ProductCreateInput & { variants: any[] }
) => {
  const { variants, ...productData } = params;

  return prisma.product.create({
    data: {
      ...productData,
      productVariants: {
        create: variants.map((v) => ({
          price: v.price,
          discountPrice: v.discountPrice,
          stock: v.stock,
          color: { connect: { id: v.colorId } },
          size: { connect: { id: v.sizeId } },
        })),
      },
    },
    include: {
      productVariants: true,
    },
  });
};

export const updateProduct = async (
  id: string,
  params: Prisma.ProductUpdateInput & { variants: any[] }
) => {
  const { variants, ...productData } = params;

  return prisma.product.update({
    where: { id },
    data: {
      ...productData,
      productVariants: {
        deleteMany: {},
        create: variants.map((v) => ({
          price: v.price,
          discountPrice: v.discountPrice,
          stock: v.stock,
          color: { connect: { id: v.colorId } },
          size: { connect: { id: v.sizeId } },
        })),
      },
    },
    include: {
      productVariants: true,
    },
  });
};
