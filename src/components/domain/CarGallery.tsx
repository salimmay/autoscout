"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CarGalleryProps {
  images: string[];
  title: string;
}

export default function CarGallery({ images, title }: CarGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // If no images, show placeholder
  if (!images || images.length === 0) {
    return (
      <div className="aspect-video w-full bg-slate-200 rounded-2xl flex items-center justify-center text-slate-400">
        No Images Available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Large Image */}
      <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
        <Image
          src={images[selectedIndex]}
          alt={`${title} - View ${selectedIndex + 1}`}
          fill
          className="object-contain" // Use contain so we don't crop car parts
          priority
        />
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "relative h-20 w-32 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all",
                selectedIndex === idx 
                  ? "border-blue-600 ring-2 ring-blue-600/20" 
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image 
                src={img} 
                alt={`Thumbnail ${idx}`} 
                fill 
                className="object-cover" 
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}