"use client";

import { z } from "zod";
import toast from "react-hot-toast";
import { Color } from "@prisma/client";
import { ColorSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { modifyColor } from "@/actions/admin/color";
import { ColorPicker } from "@/components/ui/color-picker";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { cn } from "@/lib/utils";

interface Props {
  color: Omit<Color, "createdAt" | "updatedAt">;
}

const EditColor = ({ color }: Props) => {
  const [name, setName] = useState(color.name);
  const [value, setValue] = useState(color.value ?? "#000000");
  const [ignoreValue, setIgnoreValue] = useState(!color.value);

  const [errors, setErrors] = useState<{ name?: string; value?: string }>({});
  const [loading, setLoading] = useState(false);

  const validateField = (field: "name" | "value", fieldValue: string) => {
    const result = ColorSchema.safeParse({ name, value, [field]: fieldValue });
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

    const result = ColorSchema.safeParse({ name, value });
    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors({
        name: errors.properties?.name?.errors?.[0],
        value: errors.properties?.value?.errors?.[0],
      });
      return;
    }

    setLoading(true);
    try {
      const { success, fieldErrors, error } = await modifyColor({
        id: color.id,
        name,
        value: ignoreValue ? null : value,
      });

      if (success) {
        toast.success("Color updated");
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
        <h2 className="text-lg font-semibold">Edit color</h2>
        <p className="text-sm text-gray-600">Update color details.</p>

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

        <div className="flex justify-between">
          <div className={cn({ "opacity-50": ignoreValue })}>
            <label htmlFor="value" className="text-sm font-medium">
              Value
            </label>
            <ColorPicker
              value={value}
              onChange={(e) => setValue(e.target.value)}
              loading={loading}
              disabled={loading || ignoreValue}
            />
            {errors.value && (
              <p className="text-xs mt-1 text-red-600">{errors.value}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="ignore-value"
              checked={ignoreValue}
              onCheckedChange={(checked) => setIgnoreValue(checked)}
              disabled={loading}
            />
            <Label htmlFor="ignore-value">Ignore value</Label>
          </div>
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

export default EditColor;
