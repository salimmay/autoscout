"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FiltersSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [selectedFuels, setSelectedFuels] = useState<string[]>([]);
  // New State for Source
  const [selectedSources, setSelectedSources] = useState<string[]>([]);

  useEffect(() => {
    // Load from URL
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const fuels = searchParams.get("fuel")?.split(",") || [];
    const sources = searchParams.get("sources")?.split(",") || [];

    if (minPrice || maxPrice) setPriceRange([Number(minPrice) || 0, Number(maxPrice) || 200000]);
    if (fuels.length) setSelectedFuels(fuels);
    if (sources.length && sources[0] !== "all") setSelectedSources(sources);
  }, [searchParams]);

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    params.set("minPrice", priceRange[0].toString());
    params.set("maxPrice", priceRange[1].toString());

    if (selectedFuels.length > 0) params.set("fuel", selectedFuels.join(","));
    else params.delete("fuel");

    // Save Sources to URL
    if (selectedSources.length > 0) params.set("sources", selectedSources.join(","));
    else params.delete("sources");

    router.push(`/browse?${params.toString()}`);
  };

  // Helper for toggle
  const toggleSource = (source: string) => {
    setSelectedSources(prev => 
      prev.includes(source) ? prev.filter(s => s !== source) : [...prev, source]
    );
  };
  
  const toggleFuel = (fuel: string) => {
    setSelectedFuels(prev => 
      prev.includes(fuel) ? prev.filter(f => f !== fuel) : [...prev, fuel]
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={() => router.push("/browse")}>
          Reset
        </Button>
      </div>

      <Accordion type="single" collapsible defaultValue="source" className="w-full">
        
        {/* NEW: Source Filter */}
        <AccordionItem value="source">
          <AccordionTrigger>Source Website</AccordionTrigger>
          <AccordionContent className="space-y-3">
             <div className="flex items-center space-x-2">
                <Checkbox 
                  id="src-auto" 
                  checked={selectedSources.includes("automobile")}
                  onCheckedChange={() => toggleSource("automobile")}
                />
                <Label htmlFor="src-auto">Automobile.tn</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="src-baniola" 
                  checked={selectedSources.includes("baniola")}
                  onCheckedChange={() => toggleSource("baniola")}
                />
                <Label htmlFor="src-baniola">Baniola.tn</Label>
              </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price Range (TND)</AccordionTrigger>
          <AccordionContent className="pt-4 px-1">
            <Slider
              defaultValue={[0, 200000]}
              value={priceRange}
              max={300000}
              step={1000}
              onValueChange={setPriceRange}
              className="mb-4"
            />
            <div className="flex justify-between text-sm text-slate-600 font-medium">
              <span>{priceRange[0].toLocaleString()}</span>
              <span>{priceRange[1].toLocaleString()}+</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="fuel">
          <AccordionTrigger>Fuel Type</AccordionTrigger>
          <AccordionContent className="space-y-3">
            {["Essence", "Diesel", "Hybride", "Electrique"].map((fuel) => (
              <div key={fuel} className="flex items-center space-x-2">
                <Checkbox 
                  id={`fuel-${fuel}`} 
                  checked={selectedFuels.includes(fuel)}
                  onCheckedChange={() => toggleFuel(fuel)}
                />
                <Label htmlFor={`fuel-${fuel}`}>{fuel}</Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

      </Accordion>

      <Button onClick={handleApplyFilters} className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
        Apply Filters
      </Button>
    </div>
  );
}