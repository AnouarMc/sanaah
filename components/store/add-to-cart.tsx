"use client";

import { useState } from "react";
import { useCart } from "@/hooks";
import { CartItem } from "@/types";
import { Product } from "@/db/product";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { compareCartProducts } from "@/lib/utils";

interface Props {
  product: NonNullable<Product>;
}

const AddToCart = ({ product: { name, images, productVariants } }: Props) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const sizes = Array.from(new Set(productVariants.map((v) => v.size.name)));

  const colors = Array.from(
    new Map(productVariants.map((v) => [v.color.name, v.color])).values()
  );

  const selectedVariant = productVariants.find(
    (variant) =>
      variant.size.name === selectedSize && variant.color.name === selectedColor
  );
  const isSoldOut = selectedVariant && selectedVariant.stock <= 0;

  const router = useRouter();
  const [cartState, setCartState] = useCart();
  const { items: cart } = cartState;

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize || !selectedVariant) return;

    const newProduct: CartItem = {
      id: selectedVariant.id,
      name,
      price: selectedVariant.price,
      discountPrice: selectedVariant.discountPrice,
      size: selectedSize,
      color: selectedColor,
      imageUrl: images[0],
      quantity: 1,
      stock: selectedVariant.stock,
    };

    const updatedItems = [...cart];
    const existingProduct = updatedItems.find((p) =>
      compareCartProducts(p, newProduct)
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      updatedItems.push(newProduct);
    }

    setCartState((prev) => ({
      ...prev,
      items: updatedItems,
    }));

    router.push("/cart");
  };

  return (
    <div className="py-16 flex flex-col gap-8">
      <div>
        <div className="text-sm text-gray-600 uppercase">Size</div>
        <div className="flex flex-wrap gap-4 mt-4">
          {sizes.map((size) => (
            <div
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`cursor-pointer whitespace-nowrap rounded-xs text-sm font-semibold uppercase px-3 py-1 border ${
                selectedSize === size ? "border-black" : "border-gray-300"
              }`}
            >
              {size}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm text-gray-600 uppercase">Color</div>
        <div className="flex gap-4 mt-4">
          {colors.map(({ name, value }) =>
            value ? (
              <div
                key={name}
                onClick={() => setSelectedColor(name)}
                className={`cursor-pointer size-4 border-b pb-4 ${
                  selectedColor === name ? "border-black" : "border-transparent"
                }`}
                style={{ backgroundColor: value }}
              />
            ) : (
              <div
                key={name}
                onClick={() => setSelectedColor(name)}
                className={`text-xs cursor-pointer border-b ${
                  selectedColor === name ? "border-black" : "border-transparent"
                }`}
              >
                {name}
              </div>
            )
          )}
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <div className="flex items-center gap-2 text-lg">
          {selectedVariant ? (
            selectedVariant.discountPrice > 0 &&
            selectedVariant.discountPrice < selectedVariant.price ? (
              <>
                <span className="font-semibold">
                  ${selectedVariant.discountPrice}
                </span>
                <span className="text-gray-500 line-through text-sm">
                  ${selectedVariant.price}
                </span>
              </>
            ) : (
              <span className="font-semibold text-black">
                ${selectedVariant.price}
              </span>
            )
          ) : (
            "--"
          )}
        </div>
        <Button
          className="w-48"
          disabled={!selectedVariant || isSoldOut}
          onClick={handleAddToCart}
        >
          {isSoldOut ? "Sold Out" : "Add to cart"}
        </Button>
      </div>
    </div>
  );
};

export default AddToCart;
