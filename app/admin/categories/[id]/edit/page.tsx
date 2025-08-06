import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { getCategory } from "@/db/category";
import { notFound, redirect } from "next/navigation";
import EditCategory from "@/components/admin/edit-category";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditCategoryPage({ params }: Props) {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const { id } = await params;
  const category = await getCategory({ id, name: "", slug: "" });

  if (!category) {
    notFound();
  }

  return <EditCategory category={category} />;
}
