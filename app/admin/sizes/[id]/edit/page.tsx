import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { getSize } from "@/db/size";
import EditSize from "@/components/admin/edit-size";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditSizePage({ params }: Props) {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const { id } = await params;
  const size = await getSize({ id, name: "" });

  if (!size) {
    notFound();
  }

  return <EditSize size={size} />;
}
