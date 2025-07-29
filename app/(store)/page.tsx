import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts } from "@/db/product";

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-7 xl:gap-12">
      {featured.map(({ image, path }) => (
        <Link
          key={image}
          href={`/product/${path}`}
          className="relative flex h-[calc(50vh-5.5rem)] min-h-[232px] items-center justify-center gap-4 overflow-hidden md:h-[calc(50vh-7.5rem)] lg:h-[calc(100vh-18rem)] "
        >
          <Image
            fill
            src={image}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full object-cover duration-700 hover:scale-105"
            fetchPriority="high"
            alt="Product Image"
          />
        </Link>
      ))}
    </div>
  );
}
