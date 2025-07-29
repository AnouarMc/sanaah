import { notFound } from "next/navigation";
import { getProductBySlug } from "@/db/product";
import Carousel from "@/components/store/carousel";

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
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
      <div className="col-span-3">
        <Carousel images={product.images} name={product.name} />
      </div>

      <div className="border col-span-2">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        quaerat molestias, amet fuga laudantium tenetur, fugiat quas tempora
        facilis, modi sapiente iusto expedita error deserunt consequatur! Rerum
        cum nobis ea!
      </div>
    </div>
  );
}
