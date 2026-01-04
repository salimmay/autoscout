import { NextResponse } from "next/server";
import { scrapeAutomobileTn, scrapeBaniola, ScrapedCar } from "@/lib/scrapers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const sources = searchParams.get("sources") || "all"; // e.g. "automobile,baniola"

  console.log(`🔍 [API LIST] Query: "${query}" | Sources: ${sources}`);

  const promises = [];

  // Conditional Scraping
  if (sources === "all" || sources.includes("automobile")) {
    promises.push(scrapeAutomobileTn(query));
  }
  if (sources === "all" || sources.includes("baniola")) {
    promises.push(scrapeBaniola(query));
  }

  // Run them in PARALLEL (Fast!)
  const results = await Promise.all(promises);

  // Merge and Shuffle
  const allCars = results.flat().sort(() => Math.random() - 0.5);

  return NextResponse.json(allCars);
}