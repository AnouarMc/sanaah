import { auth } from "@/auth";
import Link from "next/link";

export default async function CustomerPage() {
  const user = (await auth())?.user;

  return (
    <div>
      <div className="hidden md:block">
        <div className="border-b border-gray-300 px-4 py-2">
          <h1 className="text-xl font-medium">Personal Info</h1>
        </div>

        <div className="p-4 grid grid-cols-2 gap-12">
          <div className="border border-gray-300">
            <h4 className="font-medium border-b border-gray-300 px-4 py-2">
              Email
            </h4>
            <div className="p-4 space-y-2">
              <p>{user?.name}</p>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>
          <div className="border border-gray-300">
            <h4 className="font-medium border-b border-gray-300 px-4 py-2">
              Address
            </h4>
            <div className="p-4 space-y-2">
              <p>{user?.name}</p>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <div className="flex flex-col gap-2">
          <Link href="/customer/account">Your Account</Link>
          <Link href="/customer/orders">Your orders</Link>
        </div>
      </div>
    </div>
  );
}
