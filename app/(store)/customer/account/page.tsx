import { auth } from "@/auth";
import Profile from "@/components/store/customer/update-name";
import DeleteUser from "@/components/store/customer/delete-user";
import UpdatePassword from "@/components/store/customer/update-password";

export default async function CustomerPage() {
  const user = (await auth())?.user;

  return (
    <div>
      <h1 className="font-semibold text-gray-900 p-4">
        Profile details{" "}
        <span className="text-xs text-gray-600">({user?.email})</span>
      </h1>
      <div className="w-full border-b" />

      <div className="p-4 space-y-4">
        <Profile user={user} />
        <div className="w-full border-b" />
        <UpdatePassword />
        <div className="w-full border-b" />
        <DeleteUser />
      </div>
    </div>
  );
}
