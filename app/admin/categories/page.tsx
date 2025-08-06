import { auth } from "@/auth";
import { Role } from "@prisma/client";
import Link from "next/link";
import { Tag } from "lucide-react";
import { redirect } from "next/navigation";
import { getAdminCategories } from "@/db/category";
import CategoryRow from "@/components/admin/category-row";

export default async function CategoriesPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const categories = await getAdminCategories();

  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-between mx-6 mt-4">
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <h1 className="text-xl font-semibold text-gray-900">Categories</h1>
        </div>
        <Link
          href="/admin/categories/add"
          className="bg-primary text-white px-4 py-2 font-medium rounded"
        >
          Add category
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 mx-6 mt-4">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-5 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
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
        </div>
      </div>
    </div>
  );
}
