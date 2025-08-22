import Link from "next/link";
import { auth } from "@/auth";
import { Ruler, Tag } from "lucide-react";
import { Role } from "@prisma/client";
import { getSizes } from "@/db/size";
import { redirect } from "next/navigation";
import SizeRow from "@/components/admin/size-row";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

export default async function SizesPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const sizes = await getSizes();

  return (
    <div>
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Ruler size={16} />
          <h1 className="font-semibold text-gray-900">Sizes</h1>
        </div>
        <Link
          href="/admin/sizes/add"
          className="bg-primary text-white text-sm px-3 py-1.5 font-medium rounded"
        >
          Add size
        </Link>
      </div>
      <div className="bg-white rounded-xl border border-gray-300 mx-6 mt-4">
        {sizes.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <EmptyStateIcon />
            <p className="font-medium">No sizes found</p>
          </div>
        )}

        {sizes.length !== 0 && (
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-[1fr_36px] gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div>Name</div>
                <div></div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {sizes.map((size) => (
                <SizeRow key={size.id} size={size} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
