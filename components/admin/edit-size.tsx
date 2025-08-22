"use client";

import { z } from "zod";
import toast from "react-hot-toast";
import { Size } from "@prisma/client";
import { SizeSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { modifySize } from "@/actions/admin/size";
import { isRedirectError } from "next/dist/client/components/redirect-error";

interface Props {
  size: Omit<Size, "createdAt" | "updatedAt">;
}

const EditSize = ({ size }: Props) => {
  const [name, setName] = useState(size.name);

  const [errors, setErrors] = useState<{ name?: string }>({});
  const [loading, setLoading] = useState(false);

  const validateField = (field: "name", fieldValue: string) => {
    const result = SizeSchema.safeParse({ name: fieldValue });
    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors((prev) => ({
        ...prev,
        [field]: errors.properties?.[field]?.errors?.[0],
      }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = SizeSchema.safeParse({ name });
    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors({
        name: errors.properties?.name?.errors?.[0],
      });
      return;
    }

    setLoading(true);
    try {
      const { success, fieldErrors, error } = await modifySize({
        id: size.id,
        name,
      });

      if (success) {
        toast.success("Size updated");
      } else {
        if (fieldErrors) {
          setErrors(fieldErrors);
        } else if (error) {
          toast.error(error.message);
        }
      }
    } catch (error) {
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-300 max-w-xl mx-auto mt-4">
      <form onSubmit={onSubmit} className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">Edit size</h2>
        <p className="text-sm text-gray-600">Update size details.</p>

        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => validateField("name", name)}
            disabled={loading}
            className="mt-2"
          />
          {errors.name && (
            <p className="text-xs mt-1 text-red-600">{errors.name}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            loading={loading}
            disabled={loading}
            className="min-w-32"
          >
            Save changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditSize;
