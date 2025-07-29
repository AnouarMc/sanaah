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
    description: `Embrace the essence of Moroccan heritage with our Azilal Berber rug, a masterpiece born from the deft hands of our cooperative's women weavers. Nestled in the heart of the Atlas Mountains, our artisans breathe life into each rug, weaving centuries of culture into its threads. Sourced from premium organic sheep wool, our Azilal rug stands as a beacon of comfort and longevity. Its wool is spun with care, dyed using only natural pigments, culminating in a palette of colors that dance across intricate patterns—each a narrative of the Berber identity.
            Our collection is not merely a series of rugs but a gallery of one-of-a-kind art pieces. The bold, spontaneous designs do more than captivate the eye—they are a homage to the timeless techniques and vibrant spirit of the Berber people.
            Opting for an Azilal rug from our collection means more than acquiring a decor piece; it signifies holding a fragment of history, a sustainable choice that weaves eco-consciousness with luxury. Allow this rug to infuse your space with its storied patterns and organic elegance, and let every thread tell its tale in your home.`,
    price: 1055,
    discountPrice: 0,
    seoKeywords: `Azilal rug, Moroccan rug, Berber rug, large Moroccan rug, handwoven rug, organic wool rug, natural dyed rug, Atlas Mountains rug, artisan made rug, Moroccan home decor, sustainable rug, eco-friendly rug, traditional Berber rug, Moroccan heritage rug, one-of-a-kind rug, Moroccan tribal rug, handmade wool rug, Moroccan interior design, Azilal carpet`,
    seoDescription: `Authentic large Azilal rug (290 x 195 cm), handwoven by Berber women in the Atlas Mountains using organic wool and natural dyes. A sustainable and unique Moroccan statement piece.`,
    images: [
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4OUFbpm49MCqZEtOe9V8LTsJR67brASlfh34G",
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4GGPN4BtRyOCIceZzwpqWLSfUXtd4Hr72hEm0",
    ],
    availableColors: [],
    productCategories: ["Boucherouite Rugs"],
    productSizes: ["Small (about 150x100cm)", "Medium (about 250x150cm)"],
  },

  {
    name: "Handmade Azilal Rug, 240 x 145 cm, AZO-503",
    slug: "handmade-azilal-rug-240-x-145-cm-azo-503",
    description: `Embrace the essence of Moroccan heritage with our Azilal Berber rug, a masterpiece born from the deft hands of our cooperative's women weavers. Nestled in the heart of the Atlas Mountains, our artisans breathe life into each rug, weaving centuries of culture into its threads. Sourced from premium organic sheep wool, our Azilal rug stands as a beacon of comfort and longevity. Its wool is spun with care, dyed using only natural pigments, culminating in a palette of colors that dance across intricate patterns—each a narrative of the Berber identity.
            Our collection is not merely a series of rugs but a gallery of one-of-a-kind art pieces. The bold, spontaneous designs do more than captivate the eye—they are a homage to the timeless techniques and vibrant spirit of the Berber people.
            Opting for an Azilal rug from our collection means more than acquiring a decor piece; it signifies holding a fragment of history, a sustainable choice that weaves eco-consciousness with luxury. Allow this rug to infuse your space with its storied patterns and organic elegance, and let every thread tell its tale in your home.`,
    price: 605,
    discountPrice: 0,
    seoKeywords: `Azilal rug, Moroccan rug, Berber rug, large Moroccan rug, handwoven rug, organic wool rug, natural dyed rug, Atlas Mountains rug, artisan made rug, Moroccan home decor, sustainable rug, eco-friendly rug, traditional Berber rug, Moroccan heritage rug, one-of-a-kind rug, Moroccan tribal rug, handmade wool rug, Moroccan interior design, Azilal carpet`,
    seoDescription: `Authentic large Azilal rug (290 x 195 cm), handwoven by Berber women in the Atlas Mountains using organic wool and natural dyes. A sustainable and unique Moroccan statement piece.`,
    images: [
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4wmD2KfnYUz7hKrTysHmXZxAl6BMnouFIvCRE",
      "https://viz95ru4x3.ufs.sh/f/aSKjyMzZCSv4LNlx5xWgaXOxRv4DAQLGl0VSpwy27fqImbHM",
    ],
    availableColors: [],
    productCategories: ["Azilal Rugs"],
    productSizes: ["Small (about 150x100cm)"],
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

  // products
  for (const product of PRODUCTS) {
    const createdProduct = await prisma.product.create({
      data: {
        name: product.name,
        description: product.description,
        slug: product.slug,
        price: product.price,
        discountPrice: product.discountPrice || undefined,
        deleted: false,
        images: product.images,
        seoKeywords: product.seoKeywords,
        seoDescription: product.seoDescription,

        productCategories: {
          connect: product.productCategories.map((name) => ({ name })),
        },

        availableColors: {
          connect: product.availableColors.map((name) => ({ name })),
        },

        productSizes: {
          connect: product.productSizes.map((name) => ({ name })),
        },
      },
    });
  }

  // FeaturedProducts
  const productsForFeatured = await prisma.product.findMany({
    take: 2,
  });

  for (const product of productsForFeatured) {
    await prisma.featuredProducts.upsert({
      where: { path: product.slug },
      update: {
        image: product.images[0],
      },
      create: {
        path: product.slug,
        image: product.images[0],
      },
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
