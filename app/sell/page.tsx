"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function SellPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 bg-slate-50 dark:bg-slate-950">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Listing Submitted!</h1>
        <p className="text-slate-500 max-w-md">
          Your car has been submitted for review. Since this is a demo, the data was not actually saved to a database.
        </p>
        <Button className="mt-8" onClick={() => setSubmitted(false)}>Post Another Car</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Sell your car for free</h1>
          <p className="text-slate-500 mt-2">Reach thousands of buyers across Tunisia in one click.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-8">
          
          {/* Section 1: Car Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white border-b pb-2 border-slate-100 dark:border-slate-800">Car Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Make</label>
                <Input placeholder="e.g. Volkswagen" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Model</label>
                <Input placeholder="e.g. Golf 8" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Year</label>
                <Input type="number" placeholder="2022" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Mileage (km)</label>
                <Input type="number" placeholder="0" required />
              </div>
            </div>
          </div>

          {/* Section 2: Price & Desc */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white border-b pb-2 border-slate-100 dark:border-slate-800">Price & Description</h3>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Price (TND)</label>
              <Input type="number" placeholder="e.g. 50000" className="text-lg font-semibold" required />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <textarea 
                className="w-full min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Describe the condition, features, and history..."
              />
            </div>
          </div>

          {/* Section 3: Photos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white border-b pb-2 border-slate-100 dark:border-slate-800">Photos</h3>
            
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
              <Upload className="h-10 w-10 mb-4 text-slate-400" />
              <p className="font-medium">Click to upload photos</p>
              <p className="text-xs mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <Button type="submit" size="lg" className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white">
              Post Listing Now
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
}