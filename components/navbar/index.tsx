import Link from "next/link";
import { getCategories } from "@/db/category";
import Logo, { Logo2 } from "@/components/icons/logo";
import CartLink from "@/components/navbar/cart-link";
import MobileNavbar from "@/components/navbar/mobile-navbar";
import UserButton from "./user-button";
import { auth } from "@/auth";

const Navbar = async () => {
  const user = (await auth())?.user;
  const categories = await getCategories();

  return (
    <nav className="flex items-center justify-between h-28 lg:h-36 text-xs uppercase">
      <Link href="/">
        <Logo className="w-12 md:hidden" />
        <Logo2 className="w-40 hidden md:block" />
      </Link>

      <MobileNavbar categories={categories} user={user} />

      <div className="hidden md:flex items-center gap-10">
        <div className="group relative whitespace-nowrap">
          <Link className="hover:underline" href="/shop/all">
            Shop
          </Link>
          <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible absolute top-full -left-4 z-10">
            <ul className="bg-[#f8f6f1] shadow-md space-y-4 p-4 mt-4">
              {categories.map((category) => (
                <li
                  key={category.slug}
                  className="transition-color hover:text-gray-600 relative"
                >
                  <Link href={`/shop/${category.slug}`}>{category.name}</Link>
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

        <CartLink />

        <UserButton user={user} />
      </div>
    </nav>
  );
};

export default Navbar;
