"use client";

import z from "zod";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";
import { CategorySchema } from "@/schemas";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { addCategory } from "@/actions/admin/category";
import { FormEvent, useState, useEffect } from "react";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [autoSlug, setAutoSlug] = useState(true);

  const [errors, setErrors] = useState<{ name?: string; slug?: string }>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (autoSlug) {
      setSlug(slugify(name));
    }
  }, [name, autoSlug]);

  const validateField = (field: "name" | "slug", value: string) => {
    const result = CategorySchema.safeParse({ name, slug, [field]: value });
    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors((prev) => ({
        ...prev,
        [field]: errors.properties?.[field]?.errors[0],
      }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const result = CategorySchema.safeParse({ name, slug });
      if (!result.success) {
        const errors = z.treeifyError(result.error);
        setErrors({
          name: errors.properties?.name?.errors[0],
          slug: errors.properties?.slug?.errors[0],
        });
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await addCategory({ name, slug });
      if (success) {
        setName("");
        setSlug("");
        toast.success("Category created");
      } else {
        if (fieldErrors) {
          setErrors(fieldErrors);
        } else if (error) {
          toast.error(error.message);
        }
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-300 max-w-xl mx-auto mt-4">
      <form onSubmit={onSubmit} className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">Add category</h2>
        <p className="text-sm text-gray-600">
          Create a new category for products.
        </p>

        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <Input
            id="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            onBlur={() => validateField("name", name)}
            placeholder="e.g. Azilal Rugs"
            disabled={loading}
            className="mt-2"
          />
          {errors.name && (
            <p className="text-xs mt-1 text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="slug" className="text-sm font-medium">
              Slug (URL)
            </label>
            <button
              type="button"
              className="cursor-pointer text-xs text-gray-600 hover:underline"
              onClick={() => {
                setAutoSlug((s) => {
                  const next = !s;
                  if (next) setSlug(slugify(name));
                  return next;
                });
              }}
            >
              {autoSlug ? "Manual edit" : "Auto-generate"}
            </button>
          </div>

          <Input
            id="slug"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              if (autoSlug) setAutoSlug(false);
            }}
            onBlur={() => validateField("slug", slug)}
            placeholder="e.g. azilal-rugs"
            disabled={loading}
            className="mt-2"
          />
          {errors.slug && (
            <p className="text-xs mt-1 text-red-600">{errors.slug}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            loading={loading}
            disabled={loading}
            className="min-w-34"
          >
            Create category
          </Button>
        </div>
      </form>
    </div>
  );
}
