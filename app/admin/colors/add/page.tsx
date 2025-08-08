import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import AddColor from "@/components/admin/add-color";

export default async function AddColorPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  return <AddColor />;
}
