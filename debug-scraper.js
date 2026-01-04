const cheerio = require('cheerio');

async function debugScrape() {
  const url = "https://www.automobile.tn/fr/occasion";
  
  console.log(`\n🔍 Connecting to: ${url}...`);

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9,fr;q=0.8",
        "Referer": "https://www.google.com/",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
      }
    });

    console.log(`📡 Status Code: ${response.status}`);

    const html = await response.text();
    const $ = cheerio.load(html);

    // 1. Check Page Title (Did we get the real page?)
    const pageTitle = $("title").text().trim();
    console.log(`📄 Page Title: "${pageTitle}"`);

    if (pageTitle.includes("Access denied") || pageTitle.includes("Just a moment")) {
      console.error("❌ BLOCKED: Cloudflare/Security is stopping the script.");
      return;
    }

    // 2. Check for the Items
    const items = $(".occasion-item"); // Try the standard selector
    console.log(`📦 Found ${items.length} items with selector '.occasion-item'`);

    if (items.length === 0) {
        console.log("⚠️ No items found. Printing first 500 chars of body to analyze structure:");
        console.log($("body").html()?.substring(0, 500));
        
        // Try to find ANY links to debug
        console.log(`🔗 Total Links found on page: ${$("a").length}`);
    } else {
        // Success? Print the first one
        const firstTitle = items.first().find("h2").text().trim();
        const firstPrice = items.first().find(".price").text().trim();
        console.log(`✅ Success! First Item: ${firstTitle} - ${firstPrice}`);
    }

  } catch (error) {
    console.error("🔥 Fatal Error:", error.message);
  }
}

debugScrape();