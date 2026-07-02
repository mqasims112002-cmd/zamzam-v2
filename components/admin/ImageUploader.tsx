"use client";

import { type ChangeEvent, useEffect, useRef } from "react";

type ImageUploaderProps = {
  images: File[];
  setImages: (images: File[]) => void;
  existingImages?: string[];
};

export default function ImageUploader({ images, setImages, existingImages = [] }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (images.length === 0 && inputRef.current) {
      inputRef.current.value = "";
    }
  }, [images.length]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    setImages(Array.from(event.target.files));
    event.target.value = "";
  };

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full rounded-lg bg-yellow-500 py-3 font-bold text-black transition hover:bg-yellow-400"
      >
        Choose Images
      </button>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {existingImages.map((imageUrl, index) => (
          <img
            key={`existing-${imageUrl}-${index}`}
            src={imageUrl}
            alt="Existing product preview"
            className="h-28 w-full rounded-lg object-cover"
          />
        ))}

        {images.map((image, index) => (
          <img
            key={`${image.name}-${index}`}
            src={URL.createObjectURL(image)}
            alt="Selected product preview"
            className="h-28 w-full rounded-lg object-cover"
          />
        ))}
      </div>
    </div>
  );
}

