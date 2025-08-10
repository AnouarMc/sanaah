"use client";

import { User } from "next-auth";
import { useState } from "react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updateName } from "@/actions/manage-account";

const UpdateName = ({ user }: { user?: User }) => {
  const [showUpdate, setShowUpdate] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    try {
      setLoading(true);
      const { success, error } = await updateName(name);
      if (!success && error) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
      setShowUpdate(false);
      router.refresh();
    }
  };

  return (
    <div className="max-w-screen-sm flex flex-col md:flex-row">
      <div className="shrink-0 w-48">
        <h2 className="text-sm font-semibold text-gray-700">Profile</h2>
      </div>

      <div className="grow overflow-hidden">
        {!showUpdate ? (
          <div
            className={cn(
              "flex items-center gap-x-4 transition-opacity duration-300"
            )}
          >
            <div className="size-12 rounded-full bg-primary" />
            <div className="text-ellipsis overflow-hidden whitespace-nowrap flex-shrink">
              {user?.name}
            </div>
            <button
              onClick={() => setShowUpdate(true)}
              className="text-sm text-primary font-medium cursor-pointer hover:bg-gray-200"
            >
              Update Profile
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-w-sm border p-4 border-gray-200 shadow-md">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Name
            </label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent"
            />
            <div className="flex gap-4 mt-2 justify-end">
              <button
                onClick={() => {
                  setShowUpdate(false);
                  setName(user?.name ?? "");
                }}
                disabled={loading}
                className="text-sm text-primary font-medium cursor-pointer hover:bg-gray-200"
              >
                Cancel
              </button>
              <Button
                onClick={handleSave}
                className="w-auto"
                loading={loading}
                disabled={loading}
              >
                Save
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateName;
