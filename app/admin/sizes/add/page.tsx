import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import AddSize from "@/components/admin/add-size";

export default async function AddSizePage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== Role.ADMIN) {
    redirect("/sign-in");
  }

  return <AddSize />;
}
