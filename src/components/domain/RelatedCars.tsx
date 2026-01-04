"use client";

import { useQuery } from "@tanstack/react-query";
import CarCard from "./CarCard";
import { Loader2 } from "lucide-react";
import { ScrapedCar } from "@/lib/scrapers";

interface RelatedCarsProps {
  currentCarId: string;
  title: string; // e.g., "Volkswagen Golf 8 GTE..."
  price: number;
}

const fetchRelated = async (query: string) => {
  const res = await fetch(`/api/cars?q=${query}`);
  if (!res.ok) throw new Error("Failed");
  return res.json();
};

export default function RelatedCars({ currentCarId, title, price }: RelatedCarsProps) {
  // 1. Smart Keyword Extraction
  // If title is "Volkswagen Golf 8...", we want to search for "Volkswagen Golf"
  const keywords = title.split(" ").slice(0, 2).join(" ");

  const { data: cars, isLoading } = useQuery({
    queryKey: ["related-cars", keywords],
    queryFn: () => fetchRelated(keywords),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-slate-300" />
      </div>
    );
  }

  // 2. Filter Logic
  // - Remove the current car (don't show it again)
  // - Optional: Sort by price closest to current price
  const related = (cars || [])
    .filter((c: ScrapedCar) => c.id !== currentCarId) // Exclude self
    .sort((a: ScrapedCar, b: ScrapedCar) => {
        // Sort by price difference (find cars with similar price)
        return Math.abs(a.price - price) - Math.abs(b.price - price);
    })
    .slice(0, 4); // Limit to 4 items

  if (related.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {related.map((car: ScrapedCar) => (
        <CarCard key={car.id} data={car} />
      ))}
    </div>
  );
}