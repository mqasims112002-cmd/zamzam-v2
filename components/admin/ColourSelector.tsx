"use client";

import { type ChangeEvent } from "react";

type ColourSelectorProps = {
  selectedColors: string[];
  onChange: (colors: string[]) => void;
};

const colors = ["Black", "White", "Gold", "Silver", "Red", "Blue", "Pink", "Green"];

export default function ColourSelector({ selectedColors, onChange }: ColourSelectorProps) {
  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      onChange(selectedColors.filter((item) => item !== color));
      return;
    }

    onChange([...selectedColors, color]);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-gray-200">Colors</p>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const isSelected = selectedColors.includes(color);

          return (
            <label
              key={color}
              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                isSelected ? "border-yellow-500 bg-yellow-500/15 text-yellow-300" : "border-gray-700 bg-[#151515] text-gray-200"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  event.stopPropagation();
                  toggleColor(color);
                }}
                className="h-4 w-4 rounded border-gray-600 bg-transparent"
              />
              <span>{color}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
