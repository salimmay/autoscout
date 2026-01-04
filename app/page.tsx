import SearchBar from "@/components/domain/SearchBar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[550px] flex flex-col items-center justify-center">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60"></div> {/* Dark Overlay */}
        </div>

        {/* Content */}
        <div className="relative z-10 container px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
            Find Your Dream Car <br/>
            <span className="text-blue-400">Without the Hassle</span>
          </h1>
          
          <p className="text-xl text-slate-200 max-w-2xl mx-auto drop-shadow-sm">
            We scan the entire Tunisian market (Automobile.tn, Tayara, etc.) to bring you the best deals in one place.
          </p>
          
          <div className="pt-6">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why use AutoScout?</h2>
            <p className="text-slate-500 mt-2">We make buying a car simple and transparent.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">All Sources</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Stop checking 5 different websites. We aggregate everything for you in real-time.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
                <div className="font-bold text-xl">DT</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Price Analysis</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We analyze market prices to tell you if a deal is Great, Fair, or Overpriced.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Direct Contact</h3>
              <p className="text-slate-600 dark:text-slate-400">
                No middlemen. We extract the seller's number so you can call them directly.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to find your next ride?</h2>
          <Link href="/browse">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 h-14 rounded-full">
              Browse Listings Now
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}