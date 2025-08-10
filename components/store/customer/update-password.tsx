"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updatePassword } from "@/actions/manage-account";

const UpdatePassword = () => {
  const [showUpdate, setShowUpdate] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);
      const { success, error } = await updatePassword(password);
      if (!success && error) {
        toast.error(error.message);
      } else {
        toast.success("Password updated successfully.");
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
      setShowUpdate(false);
      setPassword("");
    }
  };

  return (
    <div className="max-w-screen-sm flex flex-col md:flex-row">
      <div className="shrink-0 w-48">
        <h2 className="text-sm font-semibold text-gray-700">Password</h2>
      </div>

      <div className="grow overflow-hidden">
        {!showUpdate ? (
          <div className="flex items-center gap-x-4 transition-opacity duration-300">
            <div className="text-ellipsis overflow-hidden whitespace-nowrap">
              ••••••••
            </div>
            <button
              onClick={() => setShowUpdate(true)}
              className="text-sm text-primary font-medium cursor-pointer hover:underline"
            >
              Update Password
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-w-sm border p-4 border-gray-200 shadow-md rounded-md mt-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              New Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="bg-transparent"
            />
            <div className="flex gap-4 mt-2 justify-end">
              <button
                onClick={() => {
                  setShowUpdate(false);
                  setPassword("");
                }}
                disabled={loading}
                className="text-sm text-primary font-medium cursor-pointer hover:underline"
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

export default UpdatePassword;
