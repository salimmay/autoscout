const cheerio = require('cheerio');

async function findSelectors() {
  const url = "https://www.automobile.tn/fr/occasion";
  console.log(`\n🕵️  Analyzing structure of: ${url}...`);

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    const html = await response.text();
    const $ = cheerio.load(html);

    // 1. Find all elements that contain "DT" (The currency)
    // We assume the price is inside the card
    const priceElements = $("*:contains('DT')");
    console.log(`\n💰 Found ${priceElements.length} elements containing 'DT'`);

    // 2. Loop through a few and check their parents
    let potentialCards = {};

    priceElements.each((i, el) => {
      if (i > 5) return; // Only check first 5
      
      // Go up 3 levels to find the "Card" container
      const parent1 = $(el).parent();
      const parent2 = parent1.parent();
      const parent3 = parent2.parent();

      const class1 = parent1.attr('class') || 'no-class';
      const class2 = parent2.attr('class') || 'no-class';
      const class3 = parent3.attr('class') || 'no-class';

      console.log(`\nElement ${i}: ${$(el).text().trim()}`);
      console.log(` ↳ Parent 1 Class: .${class1}`);
      console.log(` ↳ Parent 2 Class: .${class2}`);
      console.log(` ↳ Parent 3 Class: .${class3}`);
    });

    console.log("\n💡 HINT: Look for a class name above that looks like 'item', 'card', 'article', or 'col-...'");

  } catch (error) {
    console.error(error);
  }
}

findSelectors();