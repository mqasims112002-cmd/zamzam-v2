"use client";

import { useState, type ChangeEvent } from "react";

type ColourSelectorProps = {
  selectedColors: string[];
  onChange: (colors: string[]) => void;
};

const defaultColors = [
  "Black",
  "White",
  "Gold",
  "Silver",
  "Red",
  "Blue",
  "Pink",
  "Green",
];

export default function ColourSelector({
  selectedColors,
  onChange,
}: ColourSelectorProps) {
  const [customColor, setCustomColor] = useState("");

  const allColors = Array.from(
    new Set([...defaultColors, ...selectedColors])
  );

  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      onChange(selectedColors.filter((item) => item !== color));
      return;
    }

    onChange([...selectedColors, color]);
  };

  const addCustomColor = () => {
    const color = customColor.trim();

    if (!color) return;

    if (!selectedColors.includes(color)) {
      onChange([...selectedColors, color]);
    }

    setCustomColor("");
  };

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-gray-200">
        Colors
      </p>

      <div className="flex flex-wrap gap-2">
        {allColors.map((color) => {
          const isSelected = selectedColors.includes(color);

          return (
            <label
              key={color}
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
                  toggleColor(color);
                }}
                className="h-4 w-4 rounded border-gray-600 bg-transparent"
              />

              <span>{color}</span>
            </label>
          );
        })}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add custom color..."
          value={customColor}
          onChange={(e) => setCustomColor(e.target.value)}
          className="flex-1 rounded-lg border border-gray-700 bg-[#111111] px-3 py-2 text-white outline-none focus:border-yellow-500"
        />

        <button
          type="button"
          onClick={addCustomColor}
          className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400"
        >
          Add
        </button>
      </div>
    </div>
  );
}