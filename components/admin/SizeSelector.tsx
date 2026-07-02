"use client";

import { type ChangeEvent } from "react";

type SizeSelectorProps = {
  selectedSizes: string[];
  onChange: (sizes: string[]) => void;
};

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "38"];

export default function SizeSelector({ selectedSizes, onChange }: SizeSelectorProps) {
  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      onChange(selectedSizes.filter((item) => item !== size));
      return;
    }

    onChange([...selectedSizes, size]);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-gray-200">Sizes</p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSizes.includes(size);

          return (
            <label
              key={size}
              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                isSelected ? "border-yellow-500 bg-yellow-500/15 text-yellow-300" : "border-gray-700 bg-[#151515] text-gray-200"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  event.stopPropagation();
                  toggleSize(size);
                }}
                className="h-4 w-4 rounded border-gray-600 bg-transparent"
              />
              <span>{size}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
