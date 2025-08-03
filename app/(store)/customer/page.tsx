import { auth } from "@/auth";
import Link from "next/link";

export default async function CustomerPage() {
  const user = (await auth())?.user;

  return (
    <div>
      <div className="hidden md:block">
        <div className="border-b border-gray-300 px-4 py-2">
          <h1 className="text-xl font-medium">Your Account</h1>
        </div>

        <div className="p-4 grid grid-cols-2 gap-4">
          <div className="border border-gray-300">
            <h4 className="font-medium border-b border-gray-300 px-4 py-2">
              Personal Info
            </h4>
            <div className="p-4 space-y-2">
              <p>{user?.name}</p>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <h1>Your account</h1>
        <div className="flex flex-col gap-2">
          <Link href="/customer/orders">Your orders</Link>
          <Link href="/customer/wishlist">Your wishlist</Link>
        </div>
      </div>
    </div>
  );
}
