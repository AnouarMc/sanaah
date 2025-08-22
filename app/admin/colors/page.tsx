import Link from "next/link";
import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { getColors } from "@/db/color";
import { Palette } from "lucide-react";
import { redirect } from "next/navigation";
import ColorRow from "@/components/admin/color-row";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

export default async function ColorsPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const colors = await getColors();

  return (
    <div>
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Palette size={16} />
          <h1 className="font-semibold text-gray-900">Colors</h1>
        </div>
        <Link
          href="/admin/colors/add"
          className="bg-primary text-white text-sm px-3 py-1.5 font-medium rounded"
        >
          Add color
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-300 mx-6 mt-4">
        {colors.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <EmptyStateIcon />
            <p className="font-medium">No colors found</p>
          </div>
        )}

        {colors.length !== 0 && (
          <>
            <div className="px-6 py-4 bg-gray-50 rounded-t-xl border-b border-gray-200">
              <div className="grid grid-cols-[1fr_1fr_36px] gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div>Name</div>
                <div>Value</div>
                <div></div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {colors.map((color) => (
                <ColorRow key={color.id} color={color} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
