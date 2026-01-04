"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NavSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSearch = () => {
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/browse?q=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") {
      setIsOpen(false);
      setQuery("");
    }
  };

  return (
    <div 
      className={cn(
        "relative h-10 flex items-center justify-end transition-all duration-300 ease-in-out",
        isOpen ? "w-[250px] lg:w-[350px]" : "w-10"
      )}
    >
      
      {/* The Input Field Container */}
      <div 
        suppressHydrationWarning={true} // <--- ADD THIS LINE
        className={cn(
          "absolute right-0 top-0 h-10 w-full transition-all duration-300 origin-right",
          isOpen ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
      >
        <Input
          ref={inputRef}
          placeholder="Search cars..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-10 w-full rounded-full bg-slate-100 dark:bg-slate-800 border-transparent focus:border-blue-500 pr-10 pl-4"
        />
        
        <button 
          onClick={() => { setIsOpen(false); setQuery(""); }}
          className="absolute right-3 top-0 h-10 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className={cn(
          "absolute right-0 top-0 h-10 w-10 rounded-full transition-all duration-300 z-10",
          isOpen ? "opacity-0 scale-50 pointer-events-none" : "opacity-100 scale-100"
        )}
      >
        <Search className="h-5 w-5 text-slate-600 dark:text-slate-400" />
      </Button>
    </div>
  );
}