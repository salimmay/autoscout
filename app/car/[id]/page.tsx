"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Loader2, Phone, ExternalLink, Calendar, Gauge, Fuel, MapPin, ChevronLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CarGallery from "@/components/domain/CarGallery";    
import RelatedCars from "@/components/domain/RelatedCars";

  
// Fetcher function
const fetchCarDetails = async (id: string) => {
  // Use the API we built earlier
  const res = await fetch(`/api/car/${id}`);
  if (!res.ok) throw new Error("Failed to load car");
  return res.json();
};

export default function CarDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: car, isLoading, isError } = useQuery({
    queryKey: ["car-detail", id],
    queryFn: () => fetchCarDetails(id),
    enabled: !!id,
  });

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center text-slate-500 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
        <p className="text-lg font-medium">Connecting to seller...</p>
        <p className="text-sm">Fetching live details from the source.</p>
      </div>
    );
  }

  // 2. Error State
  if (isError || !car) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <div className="bg-red-100 p-4 rounded-full text-red-600">
            <AlertCircle className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Car Not Found</h2>
        <p className="text-slate-500 max-w-md">
            The listing might have been sold or removed from the source website.
        </p>
        <Link href="/browse">
          <Button variant="outline">Back to Browse</Button>
        </Link>
      </div>
    );
  }

  // 3. Success State (The Page)
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      
      {/* Top Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 sticky top-16 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/browse" className="text-sm text-slate-500 hover:text-blue-600 flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" /> Back to Results
          </Link>
          <Link href={car.originalLink} target="_blank">
            <Button size="sm" variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" /> View Original Source
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Gallery & Description */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Gallery Component */}
          <CarGallery images={car.images} title={car.title} />
          
          {/* Description */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Description</h3>
            <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed text-sm">
              {car.description}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Price & Specs */}
        <div className="space-y-6">
          
          {/* Price Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-2">
                {car.title}
              </h1>
              <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100">
                Source: {car.source}
              </Badge>
            </div>
            
            <div className="text-3xl font-extrabold text-blue-600 mb-6">
              {car.price > 0 ? car.price.toLocaleString() : "Contact"} 
              <span className="text-base text-slate-500 ml-1">TND</span>
            </div>

            <Button className="w-full h-12 text-lg gap-2 bg-green-600 hover:bg-green-700 text-white">
              <Phone className="h-5 w-5" /> 
              {car.sellerPhone !== "Hidden" ? car.sellerPhone : "Show Number"}
            </Button>
          </div>

          {/* Technical Specs Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-semibold mb-4 border-b border-slate-100 pb-2">Technical Specs</h3>
            
            {/* Primary Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Year</span>
                <span className="font-medium flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {car.year}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Mileage</span>
                <span className="font-medium flex items-center gap-1">
                  <Gauge className="h-3 w-3" /> {car.mileage.toLocaleString()} km
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Fuel</span>
                <span className="font-medium flex items-center gap-1">
                  <Fuel className="h-3 w-3" /> {car.fuel}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Location</span>
                <span className="font-medium flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {car.location}
                </span>
              </div>
            </div>

            {/* Detailed Table */}
            {car.specs && Object.keys(car.specs).length > 0 && (
              <div className="space-y-2 text-sm">
                {Object.entries(car.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1 last:border-0">
                    <span className="text-slate-500">{key}</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200 text-right">
                      {value as string}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
{/* Related Cars Section */}
<div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
  <h2 className="text-xl font-bold mb-6">Similar Listings</h2>
  <RelatedCars 
    currentCarId={car.id} 
    title={car.title} 
    price={car.price} 
  />
</div>

    </div>
  );
}