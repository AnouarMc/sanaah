import Link from "next/link";
import Logo from "@/components/icons/logo";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col items-center gap-4">
        <Logo className="w-16" />
        <h2 className="text-2xl">Oops! That page can't be found</h2>
        <Link
          href="/shop/all"
          className="bg-primary text-white rounded-md font-medium px-4 py-2"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
