import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-16">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">About Us</h1>
        <p>
          Rooted in tradition and guided by purpose, we are a company dedicated
          to supporting artisan craftsmanship across Morocco. Through hands-on
          workshops and direct collaboration, we focus on heritage crafts such
          as rug weaving, leatherwork, and traditional dyeing methods.
        </p>
        <p>
          Our mission is to preserve ancestral techniques, create sustainable
          livelihoods, and connect global customers with truly meaningful,
          ethically produced pieces.
        </p>
        <p>
          Every product we offer carries a story — shaped by culture, crafted by
          hand, and made to last.
        </p>
      </div>
      <div className="relative aspect-square max-h-96 min-w-full md:min-w-1/2">
        <Image
          src="/about-1.png"
          fill
          alt="Moroccan artisan working"
          className="object-contain object-center md:object-right"
        />
      </div>
    </div>
  );
}
