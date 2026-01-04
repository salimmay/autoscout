const cheerio = require('cheerio');

async function debugBaniola() {
  // 1. Try a direct listing page  
const url = "https://baniola.tn/recherche?q=voiture";
  console.log(`\n🕵️  Connecting to: ${url}...`);

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
      }
    });

    console.log(`📡 Status Code: ${response.status}`);
    const html = await response.text();
    const $ = cheerio.load(html);

    const title = $("title").text().trim();
    console.log(`📄 Page Title: "${title}"`);

    // 2. Check for Price Elements (Currency might be written differently)
    const dtCount = $("*:contains('DT')").length;
    const tndCount = $("*:contains('TND')").length;
    const millimesCount = $("*:contains('Millimes')").length;

    console.log(`\n💰 Currency Check:`);
    console.log(`   - Elements with 'DT': ${dtCount}`);
    console.log(`   - Elements with 'TND': ${tndCount}`);
    console.log(`   - Elements with 'Millimes': ${millimesCount}`);

    // 3. Dump classes of the first few large containers to guess the structure
    console.log(`\n📦 Analyzing Grid Structure:`);
    $("div").each((i, el) => {
      if (i > 20) return;
      const cls = $(el).attr("class");
      if (cls && (cls.includes("card") || cls.includes("item") || cls.includes("product") || cls.includes("col-"))) {
         console.log(`   - Found class: .${cls}`);
      }
    });

  } catch (error) {
    console.error("🔥 Fatal Error:", error.message);
  }
}

debugBaniola();