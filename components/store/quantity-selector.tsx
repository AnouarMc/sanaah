"use client";

import { Minus, Plus } from "lucide-react";

interface Props {
  quantity: number;
  maxValue: number;
  onChange: (newQuantity: number) => void;
}

const QuantitySelector = ({ quantity, maxValue, onChange }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <button
        className="cursor-pointer p-1"
        onClick={() => onChange(Math.max(1, quantity - 1))}
      >
        <Minus size={20} />
      </button>
      <span className="px-2 text-sm font-bold">{quantity}</span>
      <button
        onClick={() => onChange(Math.min(quantity + 1, maxValue))}
        className="cursor-pointer p-1"
      >
        <Plus size={20} />
      </button>
    </div>
  );
};

export default QuantitySelector;
