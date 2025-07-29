import { PrismaClient } from "@prisma/client";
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
    productColors: ["beige", "gray"], // you can customize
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
  // categories
  for (const category of PRODUCT_CATEGORIES) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: { name: category.name, path: category.path },
    });
  }

  // sizes
  for (const size of PRODUCT_SIZES) {
    await prisma.size.upsert({
      where: { name: size.name },
      update: {},
      create: { name: size.name },
    });
  }

  // colors
  for (const color of PRODUCT_COLORS) {
    await prisma.color.upsert({
      where: { name: color.name },
      update: {},
      create: {
        name: color.name,
        value: color.value,
      },
    });
  }

  const sizeMap = Object.fromEntries(
    (await prisma.size.findMany()).map((s) => [s.name, s.id])
  );

  const colorMap = Object.fromEntries(
    (await prisma.color.findMany()).map((c) => [c.name, c.id])
  );

  for (const product of PRODUCTS) {
    const createdProduct = await prisma.product.create({
      data: {
        name: product.name,
        description: product.description,
        slug: product.slug,
        discountPrice: product.discountPrice,
        deleted: false,
        images: product.images,
        seoKeywords: product.seoKeywords,
        seoDescription: product.seoDescription,
        productCategories: {
          connect: product.productCategories.map((name) => ({ name })),
        },
      },
    });

    for (const sizeName of product.productSizes) {
      for (const colorName of product.productColors) {
        await prisma.productVariant.create({
          data: {
            productId: createdProduct.id,
            sizeId: sizeMap[sizeName],
            colorId: colorMap[colorName],
            price: product.price,
            discountPrice: product.discountPrice,
            stock: 5,
            sku: `${createdProduct.slug}-${sizeName}-${colorName}`.replace(
              /\s+/g,
              "-"
            ),
          },
        });
      }
    }
  }

  // featured products
  const featured = await prisma.product.findMany({ take: 2 });
  for (const product of featured) {
    await prisma.featuredProducts.upsert({
      where: { path: product.slug },
      update: { image: product.images[0] },
      create: { path: product.slug, image: product.images[0] },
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
