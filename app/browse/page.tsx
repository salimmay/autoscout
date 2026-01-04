"use client";

import { Suspense } from "react";
import CarCard from "@/components/domain/CarCard";
import FiltersSidebar from "@/components/domain/FiltersSidebar";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Loader2, AlertCircle, Filter } from "lucide-react";
import { ScrapedCar } from "@/lib/scrapers";
import { Button } from "@/components/ui/button"; 
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

// Fetcher function
const fetchCars = async (query: string, sources: string) => {
  const res = await fetch(`/api/cars?q=${query}&sources=${sources}`);
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
};

// --- 1. The Real Logic Component ---
function BrowseContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const sources = searchParams.get("sources") || "all";
  
  // Filter values
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || 99999999;
  const fuelFilter = searchParams.get("fuel")?.split(",") || [];
  
  const { data: cars, isLoading, isError } = useQuery({
    queryKey: ["cars", query, sources],
    queryFn: () => fetchCars(query, sources),
  });

  // Client Side Filtering Logic
  const filteredCars = cars?.filter((car: ScrapedCar) => {
    const matchesPrice = car.price >= minPrice && car.price <= maxPrice;
    const matchesFuel = fuelFilter.length === 0 || fuelFilter.some(f => 
      car.fuel.toLowerCase().includes(f.toLowerCase())
    );
    return matchesPrice && matchesFuel;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              {query ? `Results for "${query}"` : "Latest Listings"}
            </h1>
            <p className="text-slate-500 mt-1">
              Sources: Automobile.tn & Baniola (Live Scrape)
            </p>
          </div>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="w-full gap-2">
                <Filter className="h-4 w-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] overflow-y-auto">
              <div className="py-4">
                <FiltersSidebar />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
             <FiltersSidebar />
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-3">
            
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                <Loader2 className="h-10 w-10 animate-spin mb-4 text-blue-600" />
                <p>Scraping listings from multiple sources...</p>
              </div>
            )}

            {isError && (
              <div className="p-8 flex flex-col items-center text-center bg-red-50 text-red-600 rounded-xl border border-red-100">
                <AlertCircle className="h-10 w-10 mb-2" />
                <p>Failed to load cars. One of the sources might be blocking us.</p>
              </div>
            )}

            {!isLoading && !isError && (
              <>
                <div className="mb-4 text-sm text-slate-500">
                  Showing {filteredCars?.length || 0} cars
                  {cars?.length !== filteredCars?.length && ` (filtered from ${cars?.length})`}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredCars?.length > 0 ? (
                    filteredCars.map((car: ScrapedCar) => (
                      <CarCard key={car.id} data={car} />
                    ))
                  ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-slate-500 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300">
                      <p className="text-lg font-medium">No cars match your filters</p>
                      <Button 
                        variant="link" 
                        onClick={() => window.location.href = '/browse'}
                        className="text-blue-600"
                      >
                        Clear Filters
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 2. The Suspense Wrapper (Main Export) ---
export default function BrowsePage() {
  return (
    // This boundary catches the "useSearchParams" requirement during build
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    }>
      <BrowseContent />
    </Suspense>
  );
}