"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { signOut } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { deleteUser } from "@/actions/manage-account";

const DeleteUser = () => {
  const [showRemove, setShowRemove] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");
  const [error, setError] = useState("");

  const onRemove = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { success, error } = await deleteUser();
      if (success) {
        toast.success("Account deleted");
        await signOut();
      } else if (error) {
        toast.error(error.message);
      }
    } catch (err) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-screen-sm flex flex-col md:flex-row mt-2">
      <div className="mb-4 md:mb-0">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 w-48">
          Delete Account
        </h2>
      </div>
      <div className="grow overflow-hidden">
        {!showRemove && (
          <div className="flex">
            <Button
              onClick={() => setShowRemove(true)}
              className="ml-auto"
              variant="secondary"
            >
              Delete Account
            </Button>
          </div>
        )}

        {showRemove && (
          <div className="flex flex-col gap-2 max-w-sm border p-4 border-gray-200 shadow-md bg-white rounded-md">
            <p className="text-sm text-gray-700">
              This action is permanent and cannot be undone.
            </p>
            <label
              htmlFor="delete-confirm"
              className="text-sm font-medium text-gray-700"
            >
              Type <strong>Delete account</strong> below to confirm
            </label>
            <Input
              id="delete-confirm"
              autoFocus
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.currentTarget.value)}
              placeholder="Delete account"
              className="bg-transparent"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <div className="flex gap-4 mt-2 justify-end">
              <Button
                onClick={() => {
                  setError("");
                  setConfirmationText("");
                  setShowRemove(false);
                }}
                variant="secondary"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                loading={loading}
                disabled={loading || confirmationText !== "Delete account"}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteUser;
