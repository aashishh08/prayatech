const cheerio = require("cheerio");
const _ = require("lodash");

exports.bestFoodItemsExtract = (dataIn) => {
  // Load the HTML into Cheerio
  const $ = cheerio.load(dataIn);

  // Extract data from the table
  const data = [];
  $("table tr").each((index, row) => {
    // Skip the header row
    if (index === 0) return;
    const columns = $(row).find("td");
    const fooditem = $(columns[0]).text().trim();
    const restaurant = $(columns[1]).text().trim();
    const location = $(columns[2]).text().trim();
    const price = $(columns[3]).text().trim();

    data.push({
      fooditem,
      restaurant,
      location,
      price,
    });
  });
  return data;
};
