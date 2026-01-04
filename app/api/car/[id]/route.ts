import { NextResponse } from "next/server";
import { scrapeCarDetails } from "@/lib/scrapers";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  console.log(`\n📞 [API DETAIL] Received ID: ${id}`);
  
  try {
      const carDetails = await scrapeCarDetails(id);

      if (!carDetails) {
        console.error("❌ [API] Scraper returned null");
        return NextResponse.json({ error: "Car not found" }, { status: 404 });
      }

      console.log(`✅ [API] Success! Found: ${carDetails.title}`);
      return NextResponse.json(carDetails);

  } catch (e) {
      console.error("🔥 [API] Crash:", e);
      return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}