"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updatePassword } from "@/actions/manage-account";

const UpdatePassword = () => {
  const [showUpdate, setShowUpdate] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);
      const { success, error } = await updatePassword(
        currentPassword,
        newPassword
      );
      if (success) {
        setShowUpdate(false);
        setCurrentPassword("");
        setNewPassword("");
        toast.success("Password updated successfully.");
      } else if (error) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-screen-sm flex flex-col md:flex-row">
      <div className="shrink-0 w-48">
        <h2 className="text-sm font-semibold text-gray-700">Password</h2>
      </div>

      <div className="grow overflow-hidden">
        {!showUpdate ? (
          <div className="flex items-center gap-x-4 transition-opacity duration-300 mt-4 md:mt-0">
            <div className="text-ellipsis overflow-hidden whitespace-nowrap">
              ••••••••
            </div>
            <Button
              onClick={() => setShowUpdate(true)}
              className="ml-auto"
              variant="secondary"
            >
              Update Password
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-w-sm border p-4 border-gray-200 shadow-md rounded-md mt-2 bg-white">
            <label
              htmlFor="current-password"
              className="text-sm font-medium text-gray-700"
            >
              Current Password
            </label>
            <Input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="bg-transparent"
            />

            <label
              htmlFor="new-password"
              className="text-sm font-medium text-gray-700 mt-2"
            >
              New Password
            </label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="bg-transparent"
            />

            <div className="flex gap-4 mt-2 justify-end">
              <Button
                onClick={() => {
                  setShowUpdate(false);
                  setCurrentPassword("");
                  setNewPassword("");
                }}
                variant="secondary"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                loading={loading}
                disabled={loading}
                className="min-w-16"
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
