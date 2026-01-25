const puppeteer = require("puppeteer");
const fs = require("fs").promises;
const path = require("path");

/**
 * Scrapes Cruise America RV sales inventory
 * @returns {Promise<Array>} Array of RV listings
 */
const scrapeCruiseAmericaInventory = async () => {
    let browser;
    try {
        console.log("🚀 Starting Cruise America scraper...");

        browser = await puppeteer.launch({
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--no-first-run',
                '--no-zygote',
                '--single-process',
                '--disable-accelerated-2d-canvas'
            ],
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1920, height: 1080 });

        // Navigate to the inventory page
        console.log("📡 Loading inventory page...");
        await page.goto("https://www.cruiseamerica.com/buy-used-rvs/rv-sales-inventory-usa", {
            waitUntil: "networkidle2",
            timeout: 60000,
        });

        // Wait for the inventory to load (adjust selector based on actual page structure)
        console.log("⏳ Waiting for inventory to load...");
        await new Promise(resolve => setTimeout(resolve, 5000)); // Give time for dynamic content

        // Extract RV data
        const rvData = await page.evaluate(() => {
            const listings = [];

            // Try to find RV cards/listings (adjust selectors based on actual DOM)
            const rvCards = document.querySelectorAll('[class*="vehicle"], [class*="inventory"], [class*="listing"]');

            rvCards.forEach((card, index) => {
                try {
                    // Extract data from each card
                    const title = card.querySelector('h2, h3, [class*="title"], [class*="model"]')?.textContent?.trim() || '';
                    const price = card.querySelector('[class*="price"]')?.textContent?.trim() || '';
                    const location = card.querySelector('[class*="location"], [class*="city"]')?.textContent?.trim() || '';
                    const image = card.querySelector('img')?.src || '';
                    const details = card.querySelector('[class*="details"], [class*="specs"]')?.textContent?.trim() || '';

                    // Extract year, model, mileage from title or details
                    const yearMatch = title.match(/\b(19|20)\d{2}\b/);
                    const year = yearMatch ? yearMatch[0] : '';

                    const mileageMatch = (title + ' ' + details).match(/(\d{1,3}(?:,\d{3})*)\s*(?:miles|mi)/i);
                    const mileage = mileageMatch ? mileageMatch[1] : '';

                    if (title || price) {
                        listings.push({
                            id: `rv-${index + 1}`,
                            title,
                            year,
                            price,
                            location,
                            mileage,
                            image,
                            details,
                            url: window.location.href,
                            scrapedAt: new Date().toISOString(),
                        });
                    }
                } catch (err) {
                    console.error('Error parsing card:', err);
                }
            });

            return listings;
        });

        console.log(`✅ Scraped ${rvData.length} RV listings`);

        // Save to JSON file
        const dataDir = path.join(__dirname, "../data");
        await fs.mkdir(dataDir, { recursive: true });

        const filePath = path.join(dataDir, "cruise-inventory.json");
        await fs.writeFile(filePath, JSON.stringify(rvData, null, 2));

        console.log(`💾 Saved to ${filePath}`);

        return rvData;
    } catch (error) {
        console.error("❌ Scraper error:", error.message);
        throw error;
    } finally {
        if (browser) {
            await browser.close();
        }
    }
};

/**
 * Load cached inventory data
 * @returns {Promise<Array>} Cached RV listings
 */
const loadCachedInventory = async () => {
    try {
        const filePath = path.join(__dirname, "../data/cruise-inventory.json");
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.log("No cached data found, returning empty array");
        return [];
    }
};

/**
 * Get inventory (from cache or fresh scrape)
 * @param {boolean} forceRefresh - Force a fresh scrape
 * @returns {Promise<Array>} RV listings
 */
const getInventory = async (forceRefresh = false) => {
    if (forceRefresh) {
        return await scrapeCruiseAmericaInventory();
    }

    // Check if cache exists and is recent (< 24 hours)
    try {
        const filePath = path.join(__dirname, "../data/cruise-inventory.json");
        const stats = await fs.stat(filePath);
        const ageInHours = (Date.now() - stats.mtime.getTime()) / (1000 * 60 * 60);

        if (ageInHours < 24) {
            console.log("📦 Using cached inventory");
            return await loadCachedInventory();
        }
    } catch (error) {
        // File doesn't exist, will scrape fresh
    }

    console.log("🔄 Cache expired, scraping fresh data...");
    return await scrapeCruiseAmericaInventory();
};

module.exports = {
    scrapeCruiseAmericaInventory,
    loadCachedInventory,
    getInventory,
};
