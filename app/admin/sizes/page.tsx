import Link from "next/link";
import { auth } from "@/auth";
import { Tag } from "lucide-react";
import { Role } from "@prisma/client";
import { getSizes } from "@/db/size";
import { redirect } from "next/navigation";
import SizeRow from "@/components/admin/size-row";

export default async function SizesPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const sizes = await getSizes();

  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <h1 className="text-xl font-semibold text-gray-900">Sizes</h1>
        </div>
        <Link
          href="/admin/sizes/add"
          className="bg-primary text-white px-4 py-2 font-medium rounded"
        >
          Add size
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 mx-6 mt-4">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-5 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div>Name</div>
              <div></div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {sizes.map((size) => (
              <SizeRow key={size.name} size={size} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
