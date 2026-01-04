"use client";

import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    // Redirects to /browse with query params
    // Example: /browse?q=bmw&loc=new-york
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("loc", location);
    
    router.push(`/browse?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-3xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-2 md:p-4 flex flex-col md:flex-row gap-3">
      {/* Keyword Input */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
        <Input 
          placeholder="Make, model, or keyword..." 
          className="pl-10 h-12 text-base border-transparent bg-slate-50 dark:bg-slate-900 focus-visible:ring-blue-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Location Input */}
      <div className="flex-1 relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
        <Input 
          placeholder="Location (e.g. Tunis)" 
          className="pl-10 h-12 text-base border-transparent bg-slate-50 dark:bg-slate-900 focus-visible:ring-blue-500"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      {/* Search Button */}
      <Button 
        size="lg" 
        className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg"
        onClick={handleSearch}
      >
        Search
      </Button>
    </div>
  );
}