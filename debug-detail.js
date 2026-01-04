const cheerio = require('cheerio');

async function debugDetail() {
  // 1. Use a REAL, recent car link from Automobile.tn
  // (I picked a random one that is live right now)
  const url = "https://www.automobile.tn/fr/occasion/peugeot/208/121863";
  
  console.log(`\n🕵️  Testing Detail Scraper on: ${url}`);

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    const html = await response.text();
    const $ = cheerio.load(html);

    console.log(`📡 Status: ${response.status}`);
    console.log(`📄 Page Title: ${$("title").text().trim()}`);

    // --- TEST 1: Find Title ---
    const h1 = $("h1").first().text().trim();
    console.log(`\n🏷️  Title (H1): "${h1}"`);
    if (!h1) console.error("   ❌ Failed to find Title!");

    // --- TEST 2: Find Price ---
    let priceFound = false;
    $("*:contains('DT')").each((_, el) => {
      if (priceFound) return; // stop after first find
      if ($(el).children().length === 0) { // must be leaf node
        const text = $(el).text().trim();
        if (/^[0-9\s]+DT$/.test(text)) {
          console.log(`💰 Price Found: "${text}"`);
          priceFound = true;
        }
      }
    });
    if (!priceFound) console.error("   ❌ Failed to find Price!");

    // --- TEST 3: Find Images ---
    const images = [];
    $("img").each((_, el) => {
        const src = $(el).attr("src");
        if(src && (src.includes("catalogue") || src.includes("uploads")) && !images.includes(src)) {
            images.push(src);
        }
    });
    console.log(`🖼️  Images Found: ${images.length}`);
    if(images.length > 0) console.log(`   First Image: ${images[0]}`);

    // --- TEST 4: Specs ---
    console.log("\n📋 Checking Specs:");
    $("tr, li").each((_, el) => {
        const text = $(el).text().replace(/\s+/g, " ").trim();
        if(text.includes("Année")) console.log(`   Found Year: ${text}`);
        if(text.includes("Kilométrage")) console.log(`   Found Km: ${text}`);
    });

  } catch (error) {
    console.error("🔥 Fatal Error:", error);
  }
}

debugDetail();