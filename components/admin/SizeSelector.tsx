"use client";

import { useState, type ChangeEvent } from "react";

type SizeSelectorProps = {
  selectedSizes: string[];
  onChange: (sizes: string[]) => void;
};

const defaultSizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
];

export default function SizeSelector({
  selectedSizes,
  onChange,
}: SizeSelectorProps) {
  const [customSize, setCustomSize] = useState("");

  const allSizes = Array.from(
    new Set([...defaultSizes, ...selectedSizes])
  );

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      onChange(selectedSizes.filter((item) => item !== size));
      return;
    }

    onChange([...selectedSizes, size]);
  };

  const addCustomSize = () => {
    const size = customSize.trim();

    if (!size) return;

    if (!selectedSizes.includes(size)) {
      onChange([...selectedSizes, size]);
    }

    setCustomSize("");
  };

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-gray-200">
        Sizes
      </p>

      <div className="flex flex-wrap gap-2">
        {allSizes.map((size) => {
          const isSelected = selectedSizes.includes(size);

          return (
            <label
              key={size}
              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                isSelected
                  ? "border-yellow-500 bg-yellow-500/15 text-yellow-300"
                  : "border-gray-700 bg-[#151515] text-gray-200"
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

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add custom size..."
          value={customSize}
          onChange={(e) => setCustomSize(e.target.value)}
          className="flex-1 rounded-lg border border-gray-700 bg-[#111111] px-3 py-2 text-white outline-none focus:border-yellow-500"
        />

        <button
          type="button"
          onClick={addCustomSize}
          className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400"
        >
          Add
        </button>
      </div>
    </div>
  );
}