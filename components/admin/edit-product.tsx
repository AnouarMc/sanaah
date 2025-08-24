"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import z from "zod";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";
import { Product } from "@/db/product";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import TagInput from "@/components/ui/tag-input";
import { Textarea } from "@/components/ui/textarea";
import { Category, Color, Size } from "@prisma/client";
import { useState, useEffect, FormEvent } from "react";
import { modifyProduct } from "@/actions/admin/product";
import { ProductSchema, VariantsSchema } from "@/schemas";
import DropzoneUpload from "@/components/admin/dropzone-upload";
import { useRouter } from "next/navigation";

interface Props {
  categories: Omit<Category, "createdAt" | "updatedAt">[];
  colors: Omit<Color, "createdAt" | "updatedAt">[];
  sizes: Omit<Size, "createdAt" | "updatedAt">[];
  product: NonNullable<Product>;
}

const EditProduct = ({ categories, colors, sizes, product }: Props) => {
  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description);
  const [slug, setSlug] = useState(product.slug);
  const [autoSlug, setAutoSlug] = useState(false);
  const [categoryId, setCategoryId] = useState(product.categoryId);
  const [images, setImages] = useState<string[]>(product.images);
  const [selectedColors, setSelectedColors] = useState<string[]>(
    Array.from(new Set(product.productVariants.map((v) => v.color.id)))
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>(
    Array.from(new Set(product.productVariants.map((v) => v.size.id)))
  );
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [variants, setVariants] = useState<
    {
      colorId: string;
      sizeId: string;
      price: number;
      discountPrice?: number;
      stock: number;
    }[]
  >(
    product.productVariants.map((v) => ({
      colorId: v.color.id,
      sizeId: v.size.id,
      price: v.price,
      discountPrice: v.discountPrice ?? 0,
      stock: v.stock,
    }))
  );

  useEffect(() => {
    if (autoSlug) {
      setSlug(slugify(name));
    }
  }, [name, autoSlug]);

  useEffect(() => {
    setVariants((prevVariants) => {
      const updated: typeof variants = [];
      colors
        .filter((c) => selectedColors.includes(c.id))
        .forEach((c) => {
          sizes
            .filter((s) => selectedSizes.includes(s.id))
            .forEach((s) => {
              const existing = prevVariants.find(
                (v) => v.colorId === c.id && v.sizeId === s.id
              );
              updated.push({
                colorId: c.id,
                sizeId: s.id,
                price: existing?.price || 0,
                discountPrice: existing?.discountPrice || 0,
                stock: existing?.stock || 0,
              });
            });
        });

      return updated;
    });
  }, [selectedColors, selectedSizes, colors, sizes]);

  const validateField = (
    field: "name" | "slug" | "description",
    value: string
  ) => {
    const result = ProductSchema.pick({ [field]: true }).safeParse({
      [field]: value,
    });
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

  const onVariantChange = (
    colorId: string,
    sizeId: string,
    field: "price" | "discountPrice" | "stock",
    value: number
  ) => {
    setVariants((prev) =>
      prev.map((v) =>
        v.colorId === colorId && v.sizeId === sizeId
          ? { ...v, [field]: value }
          : v
      )
    );
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = ProductSchema.safeParse({
      name,
      description,
      slug,
      images,
      categoryId,
    });

    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors({
        name: errors.properties?.name?.errors[0],
        description: errors.properties?.description?.errors[0],
        slug: errors.properties?.slug?.errors[0],
        images: errors.properties?.images?.errors[0],
      });
      return;
    }

    const variantsValidation = VariantsSchema.safeParse(variants);
    if (!variantsValidation.success) {
      setErrors((prev) => ({
        ...prev,
        variants: "Invalid variants",
      }));
      return;
    }

    try {
      setLoading(true);
      const { success, error, fieldErrors } = await modifyProduct(product.id, {
        name,
        slug,
        description,
        images,
        category: { connect: { id: categoryId } },
        variants,
      });

      if (success) {
        toast.success("Product saved successfully");
        setName("");
        setDescription("");
        setSlug("");
        setAutoSlug(true);
        setCategoryId(categories[0].id);
        setImages([]);
        setSelectedColors([]);
        setSelectedSizes([]);
        setVariants([]);
        setErrors({});
        router.push("/admin");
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
    <form onSubmit={onSubmit}>
      <div className="bg-white rounded-xl border border-gray-300 max-w-xl mx-auto mt-4 p-6 space-y-4">
        <h2 className="text-lg font-semibold">Edit product details</h2>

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
          {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="slug" className="text-sm font-medium">
              Slug (URL)
            </label>
            <button
              type="button"
              className="text-xs text-gray-600 hover:underline"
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
            disabled={loading}
            className="mt-2"
          />
          {errors.slug && <p className="text-xs text-red-600">{errors.slug}</p>}
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-medium">
            Description
          </label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={() => validateField("description", description)}
            disabled={loading}
            className="mt-2"
          />
          {errors.description && (
            <p className="text-xs text-red-600">{errors.description}</p>
          )}
        </div>

        <div>
          <DropzoneUpload images={images} setImages={setImages} />
          {errors.images && (
            <p className="text-xs text-red-600">{errors.images}</p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="category" className="text-sm font-medium">
            Category
          </label>
          <Select value={categoryId} onValueChange={(v) => setCategoryId(v)}>
            <SelectTrigger className="w-full mt-2">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-300 max-w-xl mx-auto mt-4 p-6 space-y-4">
        <h2 className="text-lg font-semibold">Variants</h2>

        <TagInput
          options={colors.map((c) => ({ label: c.name, value: c.id }))}
          value={selectedColors}
          onChange={setSelectedColors}
          placeholder="Select colors..."
        />

        <TagInput
          options={sizes.map((s) => ({ label: s.name, value: s.id }))}
          value={selectedSizes}
          onChange={setSelectedSizes}
          placeholder="Select sizes..."
        />

        {errors.variants && (
          <p className="text-sm text-red-600">{errors.variants}</p>
        )}

        {variants.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 border-b">Color</th>
                  <th className="px-4 py-2 border-b">Size</th>
                  <th className="px-4 py-2 border-b">Price</th>
                  <th className="px-4 py-2 border-b">Stock</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {variants.map((v, i) => {
                  const colorName = colors.find(
                    (c) => c.id === v.colorId
                  )?.name;
                  const sizeName = sizes.find((s) => s.id === v.sizeId)?.name;
                  return (
                    <tr key={`${v.colorId}-${v.sizeId}-${i}`}>
                      <td className="px-4 py-2 border-b">{colorName}</td>
                      <td className="px-4 py-2 border-b">{sizeName}</td>
                      <td className="px-4 py-2 border-b">
                        <Input
                          type="number"
                          value={v.price}
                          onChange={(e) =>
                            onVariantChange(
                              v.colorId,
                              v.sizeId,
                              "price",
                              parseInt(e.target.value)
                            )
                          }
                        />
                      </td>
                      <td className="px-4 py-2 border-b">
                        <Input
                          type="number"
                          value={v.stock}
                          onChange={(e) =>
                            onVariantChange(
                              v.colorId,
                              v.sizeId,
                              "stock",
                              parseInt(e.target.value)
                            )
                          }
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            loading={loading}
            className="min-w-32"
          >
            Save changes
          </Button>
        </div>
      </div>
    </form>
  );
};

export default EditProduct;
