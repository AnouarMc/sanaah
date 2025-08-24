import { notFound } from "next/navigation";
import { getProductBySlug } from "@/db/product";
import Carousel from "@/components/store/carousel";
import AddToCart from "@/components/store/add-to-cart";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
      <div className="lg:col-span-3">
        <Carousel images={product.images} name={product.name} />
      </div>

      <div className="lg:col-span-2 flex flex-col justify-between">
        <div>
          <h1 className="uppercase font-semibold text-black">{product.name}</h1>
          <div className="text-gray-600 text-sm mt-4">
            <p>{product.description}</p>
          </div>
        </div>
        <AddToCart product={product} />
      </div>
    </div>
  );
}
