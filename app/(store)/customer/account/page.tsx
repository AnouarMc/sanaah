import { auth } from "@/auth";
import DeleteUser from "@/components/store/customer/delete-user";
import Profile from "@/components/store/customer/update-name";
import UpdatePassword from "@/components/store/customer/update-password";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function CustomerPage() {
  const user = (await auth())?.user;

  return (
    <div>
      <div className="md:hidden">
        <div className="flex gap-2 items-center">
          <Link href="/customer">
            <ArrowLeft size={18} />
          </Link>
          <span>Your Account</span>
        </div>
        <div className="space-y-4 mt-4">
          <Profile user={user} />
        </div>
      </div>

      <div className="hidden md:block">
        <div className="border-b border-gray-300 px-4 py-2">
          <h1 className="text-xl font-medium">Your Account</h1>
        </div>

        <div className="p-4 space-y-4">
          <Profile user={user} />
          <UpdatePassword />
          <DeleteUser />
        </div>
      </div>
    </div>
  );
}
