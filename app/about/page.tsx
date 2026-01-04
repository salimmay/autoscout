import { CheckCircle2, Search, BarChart3, Shield, AlertTriangle, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      
      {/* Hero Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            The Search Engine for <br />
            <span className="text-blue-600">Tunisian Cars.</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            AutoScout is a free, open-source aggregator designed to help you find listings from across the web in one place.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              Searching for a used car usually involves opening 10 different tabs: Automobile.tn, Baniola, Tayara, and more. It's time-consuming and confusing.
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              **AutoScout is not a marketplace.** We do not sell cars. Instead, we act as a specialized search engine. We index public listings and provide direct links back to the original sellers, driving traffic to the source platforms.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/browse">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full">
                  Start Searching
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: Search, title: "Centralized Search", desc: "We index public data to save you time." },
              { icon: ExternalLink, title: "Traffic Driver", desc: "We redirect all buyers to the original source." },
              { icon: Shield, title: "100% Free", desc: "No ads, no fees, no premium accounts." },
              { icon: CheckCircle2, title: "Educational", desc: "Built as a non-profit portfolio project." },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                <item.icon className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Disclaimer / Fair Use Notice */}
      <section className="py-16 bg-slate-100 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-start gap-4 p-6 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900 rounded-2xl">
            <AlertTriangle className="h-6 w-6 text-yellow-600 shrink-0 mt-1" />
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-yellow-800 dark:text-yellow-500">
                Legal Disclaimer & Data Usage
              </h3>
              <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2">
                <p>
                  <strong>1. No Affiliation:</strong> AutoScout is an independent project and is not affiliated with, endorsed by, or sponsored by Automobile.tn, Baniola, or any other indexed platform.
                </p>
                <p>
                  <strong>2. Fair Use & Indexing:</strong> This website operates as a search engine indexing publicly available data. We do not store permanent copies of databases, nor do we claim ownership of the content. All images, titles, and trademarks belong to their respective owners.
                </p>
                <p>
                  <strong>3. Non-Commercial:</strong> This project is strictly for educational and portfolio purposes. It generates no revenue, displays no advertisements, and collects no user data.
                </p>
                <p>
                  <strong>4. Right to Removal:</strong> If you are a platform owner and wish to have your listings removed from our index, please contact us, and we will update our `robots.txt` compliance immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 text-center text-slate-500 text-sm">
        <p>Built with ❤️ in Tunisia. Designed to make the market transparent.</p>
      </section>
    </div>
  );
}