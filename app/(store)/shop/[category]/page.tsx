import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/db/product";

interface props {
  params: Promise<{ category?: string }>;
}

export default async function ShopPage({ params }: props) {
  const category = (await params).category ?? "all";
  const products = await getProducts(category);

  return (
    <div className="grid gap-x-4 gap-y-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const { name, images, slug, productVariants } = product;
        const [mainImage, hoverImage] = images;
        const price = productVariants[0]?.price ?? 0;
        const availableColors = [
          ...new Map(
            productVariants.map((v) => [v.color.id, v.color])
          ).values(),
        ];

        return (
          <div key={slug}>
            <Link
              href={`/product/${slug}`}
              className="relative block aspect-[5/4]"
            >
              <Image
                src={mainImage}
                alt="Product Image"
                className="duration-300 ease-in-out hover:opacity-100 lg:hover:opacity-0 rounded-md"
                fill
              />
              {hoverImage && (
                <Image
                  src={hoverImage}
                  alt="Product Image"
                  className="absolute left-0 top-0 z-[-1] hidden lg:inline rounded-md"
                  fill
                />
              )}

              <div className="absolute bottom-2 left-2 flex justify-between gap-x-2 md:-bottom-8 md:left-0">
                {availableColors.map((color) => (
                  <div
                    key={color.name}
                    className="border border-black h-3 w-3 relative overflow-hidden"
                    style={color.value ? { backgroundColor: color.value } : {}}
                  >
                    {!color.value && (
                      <div className="absolute w-full h-[1px] bg-black rotate-45 top-1/2 left-0" />
                    )}
                  </div>
                ))}
              </div>
            </Link>

            <div className="flex flex-col items-end gap-1 mt-5">
              <h1 className="text-xs uppercase text-black">{name}</h1>
              <p className="text-sm font-bold text-black">${price}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
