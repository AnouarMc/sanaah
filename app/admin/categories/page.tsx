import { auth } from "@/auth";
import { Role } from "@prisma/client";
import Link from "next/link";
import { Group, Tag } from "lucide-react";
import { redirect } from "next/navigation";
import { getAdminCategories } from "@/db/category";
import CategoryRow from "@/components/admin/category-row";
import EmptyStateIcon from "@/components/icons/empty-state-icon";

export default async function CategoriesPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const categories = await getAdminCategories();

  return (
    <div>
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Group size={16} />
          <h1 className="font-semibold text-gray-900">Categories</h1>
        </div>
        <Link
          href="/admin/categories/add"
          className="bg-primary text-white text-sm px-3 py-1.5 font-medium rounded"
        >
          Add category
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-300 mx-6 my-4">
        {categories.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <EmptyStateIcon />
            <p className="font-medium">No categories found</p>
          </div>
        )}

        {categories.length !== 0 && (
          <>
            <div className="px-6 py-4 bg-gray-50 rounded-t-xl border-b border-gray-200">
              <div className="grid grid-cols-[1fr_1fr_1fr_36px] gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div>Name</div>
                <div>Slug</div>
                <div>Nb of products</div>
                <div></div>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {categories.map((category) => (
                <CategoryRow key={category.id} category={category} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
