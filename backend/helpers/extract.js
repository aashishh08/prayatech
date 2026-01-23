const cheerio = require("cheerio");
const _ = require("lodash");

exports.itineraryExtract = (dataIn) => {
  // Load the HTML into Cheerio
  const $ = cheerio.load(dataIn);

  // Extract data from the table
  const data = [];
  $("table tr").each((index, row) => {
    // Skip the header row
    if (index === 0) return;
    const columns = $(row).find("td");
    const day = $(columns[0]).text().trim();
    const destination = $(columns[1]).text().trim();
    const description = $(columns[2]).text().trim();
    const activities = $(columns[3]).text().trim();
    // const bestHotels = $(columns[3]).text().trim();
    // const bestFoodItems = $(columns[4]).text().trim();
    data.push({
      day,
      destination,
      description: description,
      activities: _.map(_.split(activities, ","), _.trim),
      // bestHotels: _.map(_.split(bestHotels, ","), _.trim),
      // bestFoodItems: _.map(_.split(bestFoodItems, ","), _.trim),
    });
  });
  return data;
};
