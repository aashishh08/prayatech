/**
 * Test script for Cruise America scraper
 * Run with: node test-scraper.js
 */

const { scrapeCruiseAmericaInventory } = require('./scrapers/cruiseAmerica');

console.log('🚀 Testing Cruise America Scraper...\n');

scrapeCruiseAmericaInventory()
    .then((data) => {
        console.log('\n✅ Scraper test completed successfully!');
        console.log(`📊 Found ${data.length} RV listings\n`);

        if (data.length > 0) {
            console.log('📝 Sample listing:');
            console.log(JSON.stringify(data[0], null, 2));
        } else {
            console.log('⚠️  No listings found. The page structure may have changed.');
            console.log('💡 Check the selectors in scrapers/cruiseAmerica.js');
        }
    })
    .catch((error) => {
        console.error('\n❌ Scraper test failed:');
        console.error(error.message);
        process.exit(1);
    });
