import Link from "next/link";
import { getCategories } from "@/db/category";
import { Logo2 } from "@/components/icons/logo";
import MobileNavbar from "@/components/navbar/mobile-navbar";

const Navbar = async () => {
  const categories = await getCategories();

  return (
    <nav className="flex h-20 items-center justify-between md:h-28 lg:h-36 text-xs uppercase">
      <Link href="/">
        <Logo2 className="w-40" />
      </Link>

      <MobileNavbar categories={categories} />

      <div className="hidden md:flex items-center gap-10">
        <div className="group relative whitespace-nowrap">
          <Link className="hover:underline" href="/shop">
            Shop
          </Link>
          <div className="px-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible absolute top-full -left-4 z-10 bg-background">
            <ul>
              {categories.map((category) => (
                <li
                  key={category.path}
                  className="transition-color hover:text-gray-600 relative my-4"
                >
                  <Link href={`/shop/${category.path}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link className="cursor-pointer uppercase" href="/about">
          About
        </Link>

        <Link className="cursor-pointer uppercase" href="/contact">
          Contact
        </Link>

        <Link className="uppercase" href="/cart">
          CART
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
