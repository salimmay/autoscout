import * as cheerio from "cheerio";

// --- Types ---
export interface ScrapedCar {
  id: string;
  title: string;
  price: number;
  currency: string;
  year: number;
  mileage: number;
  fuel: string;
  location: string;
  image: string;
  source: string;
  originalLink: string;
  postedAt: string;
}

export interface CarDetails extends ScrapedCar {
  description: string;
  images: string[];
  sellerPhone?: string;
  specs: Record<string, string>;
}

// --- Helpers ---
const generateId = (url: string) => Buffer.from(url).toString('hex');

async function fetchHtml(url: string) {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Cache-Control": "no-cache",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
      },
      next: { revalidate: 0 }
    });
    if (!response.ok) {
      console.error(`❌ [Fetch Error] Status ${response.status} for ${url}`);
      return null;
    }
    const html = await response.text();
    return cheerio.load(html);
  } catch (error) {
    console.error(`❌ [Fetch Failed] ${error}`);
    return null;
  }
}

// --- 1. List Scraper (Automobile.tn) ---
export async function scrapeAutomobileTn(query: string): Promise<ScrapedCar[]> {
  const baseUrl = "https://www.automobile.tn";
  const url = query 
    ? `${baseUrl}/fr/occasion?keyword=${encodeURIComponent(query)}`
    : `${baseUrl}/fr/occasion`;

  console.log(`🔍 [List Scraper] Connecting to: ${url}`);
  const $ = await fetchHtml(url);
  if (!$) return [];

  const cars: ScrapedCar[] = [];
  const uniqueIds = new Set<string>();

  $("*").each((_, el) => {
    if ($(el).children().length > 20) return;
    const text = $(el).text().trim();
    
    if (/^[0-9\s]+DT$/.test(text) && text.length < 15) {
      const price = parseInt(text.replace(/\D/g, ""));
      if (!price || price < 2000) return; 

      let container = $(el).parent();
      let foundCard = false;
      let attempts = 0;

      while (attempts < 6 && !foundCard) {
        const allLinks = container.find("a");
        let validLink = "";

        allLinks.each((_, link) => {
          const href = $(link).attr("href");
          if (href && href.includes("/occasion/") && !href.includes("vendeurs-pro") && !href.includes("javascript") && href.length > 10) {
            validLink = href;
            return false;
          }
        });

        if (validLink) {
          const title = container.find("h2, h3, h4").first().text().trim();
          if (title && !uniqueIds.has(validLink)) {
            foundCard = true;
            uniqueIds.add(validLink);
            const fullLink = `${baseUrl}${validLink}`;
            
            let validImg = "";
            container.find("img").each((_, img) => {
                const src = $(img).attr("src") || $(img).attr("data-src") || "";
                if (src && !src.includes("logo") && !src.includes("icon")) {
                    validImg = src;
                    return false; 
                }
            });
            const fullImg = validImg ? (validImg.startsWith("http") ? validImg : `${baseUrl}${validImg}`) : "";
            
            const allText = container.text();
            const year = parseInt(allText.match(/\b(20[0-2][0-9])\b/)?.[0] || "0");
            const kmMatch = allText.match(/(\d[\d\s]*)\s*(km|KM)/);
            const mileage = kmMatch ? parseInt(kmMatch[1].replace(/\D/g, "")) : 0;
            const fuel = ["Essence", "Diesel", "Hybride", "Electrique"].find(f => allText.includes(f)) || "N/A";
            const location = ["Tunis", "Sousse", "Sfax", "Nabeul", "Ariana"].find(l => allText.includes(l)) || "Tunisia";

            cars.push({
              id: generateId(fullLink),
              title,
              price,
              currency: "TND",
              year,
              mileage,
              fuel,
              location,
              image: fullImg,
              source: "Automobile.tn",
              originalLink: fullLink,
              postedAt: "Just now"
            });
          }
        }
        container = container.parent();
        attempts++;
      }
    }
  });
  return cars;
}

// --- 2. List Scraper (Baniola.tn) ---
export async function scrapeBaniola(query: string): Promise<ScrapedCar[]> {
  const baseUrl = "https://baniola.tn";
  const url = query 
    ? `${baseUrl}/voitures?keywords=${encodeURIComponent(query)}` 
    : `${baseUrl}/voitures`;

  console.log(`🔍 [Baniola List] Connecting to: ${url}`);
  const $ = await fetchHtml(url);
  if (!$) return [];

  const cars: ScrapedCar[] = [];
  const uniqueIds = new Set<string>();

  $("h3, h4, h5, .card-title, .title").each((_, titleEl) => {
    const title = $(titleEl).text().trim();
    if (!title || title.length < 5) return;

    let container = $(titleEl).parent();
    let foundCard = false;
    let attempts = 0;

    while (attempts < 5 && !foundCard) {
      const imgEl = container.find("img");
      if (imgEl.length > 0) {
        const linkEl = container.find("a").first();
        const href = linkEl.attr("href");

        if (href && !href.includes("javascript") && href.length > 5) {
           foundCard = true;
           const fullLink = href.startsWith("http") ? href : `${baseUrl}${href}`;

           if (!uniqueIds.has(fullLink)) {
             uniqueIds.add(fullLink);
             let imgSrc = imgEl.attr("src") || imgEl.attr("data-src") || "";
             if (imgSrc && !imgSrc.startsWith("http")) imgSrc = `${baseUrl}${imgSrc}`;

             let price = 0;
             const priceText = container.text().match(/(\d[\d\s]*)\s*(DT|TND)/i);
             if (priceText) price = parseInt(priceText[1].replace(/\D/g, ""));

             const allText = container.text();
             const year = parseInt(allText.match(/\b(199\d|20[0-2]\d)\b/)?.[0] || "0");
             const kmMatch = allText.match(/(\d[\d\s]*)\s*(km|KM)/);
             const mileage = kmMatch ? parseInt(kmMatch[1].replace(/\D/g, "")) : 0;
             const fuel = ["Essence", "Diesel", "Hybride", "Electrique"].find(f => allText.includes(f)) || "N/A";
             const location = ["Tunis", "Sousse", "Sfax", "Nabeul", "Ariana"].find(l => allText.includes(l)) || "Tunisia";

             cars.push({
               id: generateId(fullLink),
               title,
               price,
               currency: "TND",
               year,
               mileage,
               fuel,
               location,
               image: imgSrc,
               source: "Baniola",
               originalLink: fullLink,
               postedAt: "Just now"
             });
           }
        }
      }
      container = container.parent();
      attempts++;
    }
  });
  console.log(`✅ [Baniola] Extracted ${cars.length} cars`);
  return cars;
}

// --- 3. ROUTER (Decodes ID & Selects Scraper) ---
export async function scrapeCarDetails(encodedId: string): Promise<CarDetails | null> {
  console.log(`🔑 [Router] Decoding ID...`);
  try {
    const url = Buffer.from(encodedId, 'hex').toString('utf-8');
    console.log(`🔗 [Router] URL: ${url}`);

    if (url.includes("automobile.tn")) {
      return await scrapeAutomobileTnDetails(url);
    }
    if (url.includes("baniola.tn")) {
      return await scrapeBaniolaDetails(url);
    }
    
    return null;
  } catch (error) {
    console.error("❌ [Router] Decode Failed:", error);
    return null;
  }
}

// --- 4. Detail Scraper (Automobile.tn) ---
async function scrapeAutomobileTnDetails(url: string): Promise<CarDetails | null> {
  const $ = await fetchHtml(url);
  if (!$) return null;
  const baseUrl = "https://www.automobile.tn";

  let title = $("h1").first().text().replace(/\s+/g, " ").trim();
  if (!title) title = $(".page-title").text().trim();

  let price = 0;
  const bodyText = $("body").text(); 
  const priceMatch = bodyText.match(/(\d{1,3}(?:\s\d{3})*)\s*DT/);
  if (priceMatch) price = parseInt(priceMatch[1].replace(/\s/g, ""));

  let description = "";
  $("p, .description").each((_, el) => {
    const text = $(el).text().trim();
    if (text.length > description.length && !text.includes("Vous êtes inscrits")) description = text;
  });

  const specs: Record<string, string> = {};
  $("tr").each((_, row) => {
    const key = $(row).find("th").text().replace(":", "").trim();
    const val = $(row).find("td").text().trim();
    if (key && val) specs[key] = val;
  });

  if (description) {
    const parseTextSpec = (label: string, regex: RegExp) => {
      if (!specs[label]) {
        const match = description.match(regex);
        if (match) specs[label] = match[1].trim();
      }
    };
    parseTextSpec("Année", /(?:Année|Model|Modèle)\s*[:\s]\s*(\d{4})/i);
    parseTextSpec("Kilométrage", /(?:Kilométrage|Km)\s*[:\s]\s*([\d\s]+)/i);
    parseTextSpec("Energie", /(?:Energie|Carburant)\s*[:\s]\s*([a-zA-Z]+)/i);
  }

  const year = parseInt(specs["Année"] || "0");
  const mileage = parseInt(specs["Kilométrage"]?.replace(/\D/g, "") || "0");
  const fuel = specs["Energie"] || "N/A";
  let location = specs["Gouvernorat"] || "Tunis";
  
  const images: string[] = [];
  $("img").each((_, el) => {
    const src = $(el).attr("src") || $(el).attr("data-src");
    if (src && (src.includes("catalogue") || src.includes("uploads")) && !src.includes("logo") && !src.includes("icon")) {
      const fullSrc = src.startsWith("http") ? src : `${baseUrl}${src}`;
      if (!images.includes(fullSrc)) images.push(fullSrc);
    }
  });

  let phone = $("a[href^='tel:']").first().attr("href")?.replace("tel:", "") || "Hidden";

  if (!title) return null;

  return {
    id: generateId(url),
    title,
    price,
    currency: "TND",
    year,
    mileage,
    fuel,
    location,
    image: images[0] || "",
    source: "Automobile.tn",
    originalLink: url,
    postedAt: "Just now",
    description: description || "No description.",
    images: images.slice(0, 8),
    sellerPhone: phone,
    specs
  };
}

// --- 5. Detail Scraper (Baniola.tn) ---
async function scrapeBaniolaDetails(url: string): Promise<CarDetails | null> {
  console.log(`🚀 [Baniola Detail] Fetching: ${url}`);
  const $ = await fetchHtml(url);
  if (!$) return null;
  const baseUrl = "https://baniola.tn";

  // 1. Title (Usually h1)
  let title = $("h1").first().text().trim();
  if (!title) title = $(".product-title").text().trim();

  // 2. Price
  let price = 0;
  const priceText = $("*:contains('DT')").last().text();
  if (priceText) {
    const match = priceText.match(/(\d[\d\s]*)/);
    if (match) price = parseInt(match[1].replace(/\D/g, ""));
  }

  // 3. Specs (Using Text Regex Strategy)
  // Baniola is unstructured, so we scan the page text
  const specs: Record<string, string> = {};
  const allText = $("body").text().replace(/\s+/g, " ");

  const extract = (key: string, regex: RegExp) => {
    const match = allText.match(regex);
    if (match) specs[key] = match[1].trim();
  };

  extract("Année", /(?:Année|Modèle)\s*[:]?\s*(\d{4})/i);
  extract("Kilométrage", /(?:Kilométrage|Km)\s*[:]?\s*(\d[\d\s]*)/i);
  extract("Energie", /(?:Carburant|Energie)\s*[:]?\s*([a-zA-Z]+)/i);
  extract("Boîte", /(?:Boîte|Transmission)\s*[:]?\s*([a-zA-Z]+)/i);
  extract("Puissance", /(?:Puissance)\s*[:]?\s*(\d+)/i);

  // 4. Description
  let description = "";
  $("div, p").each((_, el) => {
    const text = $(el).text().trim();
    if (text.length > 50 && text.length > description.length) description = text;
  });

  // 5. Images
  const images: string[] = [];
  $("img").each((_, el) => {
    let src = $(el).attr("src") || $(el).attr("data-src");
    if (src && !src.includes("logo") && !src.includes("icon") && src.length > 20) {
      if (!src.startsWith("http")) src = `${baseUrl}${src}`;
      if (!images.includes(src)) images.push(src);
    }
  });

  // 6. Phone
  let phone = "Hidden";
  const phoneMatch = description.match(/\b([2459]\d{7})\b/);
  if (phoneMatch) phone = phoneMatch[0];

  const year = parseInt(specs["Année"] || "0");
  const mileage = parseInt(specs["Kilométrage"]?.replace(/\D/g, "") || "0");
  const fuel = specs["Energie"] || "N/A";
  const location = "Tunisia"; // Baniola details often miss location in text

  if (!title) return null;

  return {
    id: generateId(url),
    title,
    price,
    currency: "TND",
    year,
    mileage,
    fuel,
    location,
    image: images[0] || "",
    source: "Baniola",
    originalLink: url,
    postedAt: "Just now",
    description: description.substring(0, 1000), // Limit length
    images: images.slice(0, 8),
    sellerPhone: phone,
    specs
  };
}