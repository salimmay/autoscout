"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Calculator, TrendingUp, TrendingDown, Minus, ArrowRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrapedCar } from "@/lib/scrapers";
import CarCard from "@/components/domain/CarCard";
import Link from "next/link";

const fetchMarketData = async (query: string) => {
  // We search BROADLY (just Make + Model) to get enough data, 
  // then we filter strictly in the frontend code below.
  const res = await fetch(`/api/cars?q=${query}&sources=all`);
  if (!res.ok) throw new Error("Failed to fetch market data");
  return res.json();
};

export default function EstimatorPage() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [fuel, setFuel] = useState("");
  
  const [queryKey, setQueryKey] = useState(""); 

  const { data: cars, isLoading } = useQuery({
    queryKey: ["estimate", queryKey],
    queryFn: () => fetchMarketData(queryKey),
    enabled: !!queryKey, 
  });

  const handleEstimate = () => {
    if (!make || !model) return;
    // Search only Make + Model to capture all variations (e.g. "Megane" vs "Megane 3")
    const q = `${make} ${model}`.trim();
    setQueryKey(q);
  };

  // --- 🧠 SMART FILTERING LOGIC ---
  const getValidCars = (rawCars: ScrapedCar[]) => {
    if (!rawCars) return [];

    const targetYear = parseInt(year);
    const targetModelParts = model.toLowerCase().split(" "); // e.g. ["megane", "3"]

    return rawCars.filter((c) => {
      // 1. Basic Price Sanity Check (> 5000 TND)
      if (c.price < 5000) return false;

      // 2. Strict Model Match
      // The listing title MUST contain the model name user typed
      const titleLower = c.title.toLowerCase();
      const matchesModel = targetModelParts.every(part => titleLower.includes(part));
      if (!matchesModel) return false;

      // 3. Generation Match (Year +/- 2)
      // If user provided a year, only allow cars from that generation
      if (!isNaN(targetYear)) {
        if (c.year < targetYear - 2 || c.year > targetYear + 2) return false;
      }

      // 4. Fuel Match (Optional)
      if (fuel && c.fuel !== "N/A") {
        if (!c.fuel.toLowerCase().includes(fuel.toLowerCase())) return false;
      }

      return true;
    });
  };

  const validCars = getValidCars(cars || []);

  // --- MATH LOGIC (With Outlier Removal) ---
  const calculateStats = (data: ScrapedCar[]) => {
    if (data.length === 0) return null;
    
    // Sort by price
    const sortedPrices = data.map(c => c.price).sort((a, b) => a - b);

    // Remove outliers (Top 10% and Bottom 10%) to get "Real Market" range
    const lowIndex = Math.floor(sortedPrices.length * 0.1);
    const highIndex = Math.floor(sortedPrices.length * 0.9);
    
    // If we have very few cars, use all of them. Otherwise, slice the middle.
    const cleanedPrices = sortedPrices.length > 5 
      ? sortedPrices.slice(lowIndex, highIndex + 1)
      : sortedPrices;

    const min = cleanedPrices[0];
    const max = cleanedPrices[cleanedPrices.length - 1];
    const avg = cleanedPrices.reduce((a, b) => a + b, 0) / cleanedPrices.length;

    return { min, max, avg, count: data.length };
  };

  const stats = calculateStats(validCars);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
              <Calculator className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Free Car Price Estimator
          </h1>
          <p className="text-xl text-slate-500">
            See what your car is worth based on real-time market data from across Tunisia.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 mb-12 max-w-3xl mx-auto">
          {/* suppressHydrationWarning fixes the browser extension error */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" suppressHydrationWarning>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Make</label>
              <Input placeholder="e.g. Renault" value={make} onChange={(e) => setMake(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Model</label>
              <Input placeholder="e.g. Megane 3" value={model} onChange={(e) => setModel(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Year (Optional)</label>
              <Input type="number" placeholder="e.g. 2011" value={year} onChange={(e) => setYear(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Fuel Type (Optional)</label>
              <Select onValueChange={setFuel}>
                <SelectTrigger><SelectValue placeholder="Select fuel..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Essence">Essence</SelectItem>
                  <SelectItem value="Diesel">Diesel</SelectItem>
                  <SelectItem value="Hybride">Hybride</SelectItem>
                </SelectContent>
              </Select>
            </div>

          </div>

          <div className="mt-8">
            <Button 
              size="lg" 
              className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white transition-all hover:scale-[1.02]"
              onClick={handleEstimate}
              disabled={isLoading || !make || !model}
            >
              {isLoading ? (<><Loader2 className="h-5 w-5 animate-spin mr-2" /> Analyzing Market...</>) : "Calculate Price"}
            </Button>
          </div>
        </div>

        {/* --- RESULTS SECTION --- */}
        {stats && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-12">
            
            {/* 1. Statistics Cards */}
            <div className="space-y-8">
                <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl text-center relative overflow-hidden max-w-3xl mx-auto border border-slate-800">
                    <div className="relative z-10">
                        <h3 className="text-blue-200 uppercase tracking-wider text-xs font-bold mb-2">Estimated Market Price</h3>
                        <div className="text-5xl md:text-6xl font-extrabold mb-2 tracking-tight">
                        {Math.round(stats.avg).toLocaleString()} <span className="text-2xl text-blue-400 font-bold">TND</span>
                        </div>
                        <p className="text-slate-400 text-sm">
                            Based on {stats.count} similar listings ({make} {model}, {year && `~${year}`})
                        </p>
                    </div>
                    {/* Glow Effect */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-purple-600 rounded-full blur-[120px] opacity-20"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    {/* Low */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center shadow-sm">
                        <div className="bg-green-100 text-green-600 p-3 rounded-full mb-3"><TrendingDown className="h-6 w-6" /></div>
                        <span className="text-slate-500 text-xs uppercase font-bold tracking-wide">Lowest Price</span>
                        <span className="text-xl font-bold">{stats.min.toLocaleString()} TND</span>
                    </div>
                    {/* Avg */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-blue-100 dark:border-blue-900 flex flex-col items-center shadow-md relative overflow-hidden">
                        <div className="bg-blue-100 text-blue-600 p-3 rounded-full mb-3 relative z-10"><Minus className="h-6 w-6" /></div>
                        <span className="text-slate-500 text-xs uppercase font-bold tracking-wide relative z-10">Average Price</span>
                        <span className="text-xl font-bold relative z-10">{Math.round(stats.avg).toLocaleString()} TND</span>
                        <div className="absolute inset-0 bg-blue-50/50 dark:bg-blue-900/10"></div>
                    </div>
                    {/* High */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center shadow-sm">
                        <div className="bg-red-100 text-red-600 p-3 rounded-full mb-3"><TrendingUp className="h-6 w-6" /></div>
                        <span className="text-slate-500 text-xs uppercase font-bold tracking-wide">Highest Price</span>
                        <span className="text-xl font-bold">{stats.max.toLocaleString()} TND</span>
                    </div>
                </div>
            </div>

            {/* 2. LIVE LISTINGS GRID */}
            {validCars.length > 0 ? (
                <div className="pt-10 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Live Market Listings
                            </h2>
                            <p className="text-slate-500 mt-1">
                                These are the actual cars used to calculate your estimate.
                            </p>
                        </div>
                        <Link href={`/browse?q=${queryKey}`}>
                            <Button variant="outline" className="gap-2 hidden sm:flex">
                                View All Results <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Show top 6 matches */}
                        {validCars.slice(0, 6).map((car: ScrapedCar) => (
                            <CarCard key={car.id} data={car} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-10 text-slate-500">
                    <p>No exact matches found for your criteria. Try widening the year range.</p>
                </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}