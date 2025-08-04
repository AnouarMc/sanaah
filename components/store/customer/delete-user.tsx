"use client";

import { deleteUser } from "@/actions/manage-account";
import { signOut } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";

import { Loader2 } from "lucide-react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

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
      } else {
        toast.error(error || "Failed to delete account.");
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
          <button onClick={() => setShowRemove(true)}>Delete Account</button>
        )}

        {showRemove && (
          <div>
            <p>This action is permanent and cannot be undone.</p>
            <p>
              Type <strong>Delete account</strong> below to confirm.
            </p>
            <Input
              autoFocus
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.currentTarget.value)}
              placeholder="Delete account"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <button
              type="button"
              onClick={() => {
                setError("");
                setConfirmationText("");
                setShowRemove(false);
              }}
              disabled={loading}
            >
              Cancel
            </button>
            <Button
              loading={loading}
              disabled={loading || confirmationText !== "Delete account"}
              className="w-auto"
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteUser;
