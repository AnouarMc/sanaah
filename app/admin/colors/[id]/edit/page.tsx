import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { getColor } from "@/db/color";
import { notFound, redirect } from "next/navigation";
import EditColor from "@/components/admin/edit-color";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditColorPage({ params }: Props) {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  const { id } = await params;
  const color = await getColor({ id, name: "", value: "" });

  if (!color) {
    notFound();
  }

  return <EditColor color={color} />;
}
