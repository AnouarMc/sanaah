import { Category, Color, Size } from "@prisma/client";

// prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const PRODUCT_CATEGORIES = [
  { name: "Azilal Rugs", path: "azilal-rugs" },
  { name: "Zagora Ceramic Art", path: "zagora-ceramic-art" },
  { name: "Boucherouite Rugs", path: "boucherouite-rugs" },
  { name: "Vintage Rugs", path: "vintage-rugs" },
  { name: "Floor Pillow Poufs", path: "floor-pillow-poufs" },
  { name: "Funny Kids Rugs", path: "funny-kids-rugs" },
];

const PRODUCT_SIZES = [
  { name: "X-Large" },
  { name: "Large (about 300x200cm)" },
  { name: "Medium (about 250x150cm)" },
  { name: "Small (about 150x100cm)" },
];

const PRODUCT_COLORS = [
  { name: "black", value: "#000000" },
  { name: "gray", value: "#808080" },
  { name: "beige", value: "#E1C699" },
  { name: "white", value: "#FFFFFF" },
];

const PRODUCTS = [
  {
    name: "LARGE Azilal Rug, 290 x 195 cm, GO-711",
    slug: "large-azilal-rug-290-x-195-cm-go-711",
    description: `Embrace the essence of Moroccan heritage with our Azilal Berber rug...`,
    price: 1055,
    discountPrice: 0,
    seoKeywords: `Azilal rug, Moroccan rug, Berber rug, large Moroccan rug...`,
    seoDescription: `Authentic large Azilal rug...`,
    images: [
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4OUFbpm49MCqZEtOe9V8LTsJR67brASlfh34G",
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4GGPN4BtRyOCIceZzwpqWLSfUXtd4Hr72hEm0",
    ],
    productCategories: ["Boucherouite Rugs"],
    productSizes: ["Small (about 150x100cm)", "Medium (about 250x150cm)"],
    productColors: ["beige", "gray"],
  },
  {
    name: "Handmade Azilal Rug, 240 x 145 cm, AZO-503",
    slug: "handmade-azilal-rug-240-x-145-cm-azo-503",
    description: `Embrace the essence of Moroccan heritage with our Azilal Berber rug...`,
    price: 605,
    discountPrice: 0,
    seoKeywords: `Azilal rug, Moroccan rug, Berber rug, large Moroccan rug...`,
    seoDescription: `Authentic large Azilal rug...`,
    images: [
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4wmD2KfnYUz7hKrTysHmXZxAl6BMnouFIvCRE",
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4LNlx5xWgaXOxRv4DAQLGl0VSpwy27fqImbHM",
    ],
    productCategories: ["Azilal Rugs"],
    productSizes: ["Small (about 150x100cm)"],
    productColors: ["white"],
  },
];

async function main() {
  for (const c of PRODUCT_CATEGORIES) {
    await prisma.category.upsert({
      where: { name: c.name },
      update: {},
      create: { name: c.name, path: c.path },
    });
  }

  for (const s of PRODUCT_SIZES) {
    await prisma.size.upsert({
      where: { name: s.name },
      update: {},
      create: { name: s.name },
    });
  }

  for (const col of PRODUCT_COLORS) {
    await prisma.color.upsert({
      where: { name: col.name },
      update: {},
      create: { name: col.name, value: col.value },
    });
  }

  const sizeMap = Object.fromEntries(
    (await prisma.size.findMany()).map((s: Size) => [s.name, s.id])
  );
  const colorMap = Object.fromEntries(
    (await prisma.color.findMany()).map((c: Color) => [c.name, c.id])
  );
  const categoryMap = Object.fromEntries(
    (await prisma.category.findMany()).map((c: Category) => [c.name, c.id])
  );

  for (const p of PRODUCTS) {
    const categoryName =
      Array.isArray(p.productCategories) && p.productCategories.length > 0
        ? p.productCategories[0]
        : null;

    if (!categoryName || !categoryMap[categoryName]) {
      console.warn(
        `Skipping product "${p.name}" because category "${categoryName}" not found.`
      );
      continue;
    }

    const createdProduct = await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        slug: p.slug,
        discountPrice: p.discountPrice ?? 0,
        archived: false,
        images: p.images || [],
        seoKeywords: p.seoKeywords ?? "",
        seoDescription: p.seoDescription ?? "",
        category: { connect: { id: categoryMap[categoryName] } },
      },
    });

    for (const sizeName of p.productSizes || []) {
      for (const colorName of p.productColors || []) {
        const sizeId = sizeMap[sizeName];
        const colorId = colorMap[colorName];

        if (!sizeId) {
          console.warn(
            `Size "${sizeName}" not found for product "${p.name}". Skipping variant.`
          );
          continue;
        }
        if (!colorId) {
          console.warn(
            `Color "${colorName}" not found for product "${p.name}". Skipping variant.`
          );
          continue;
        }

        await prisma.productVariant.create({
          data: {
            productId: createdProduct.id,
            sizeId,
            colorId,
            price: p.price,
            discountPrice: p.discountPrice ?? 0,
            stock: 5,
          },
        });
      }
    }
  }

  const featured = await prisma.product.findMany({
    take: 2,
    orderBy: { createdAt: "desc" },
  });
  for (const prod of featured) {
    await prisma.featuredProducts.upsert({
      where: { path: prod.slug },
      update: { image: prod.images?.[0] ?? "" },
      create: { path: prod.slug, image: prod.images?.[0] ?? "" },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
