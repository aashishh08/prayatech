const cheerio = require("cheerio");
const _ = require("lodash");

exports.bestHotelExtract = (dataIn) => {
  // Load the HTML into Cheerio
  const $ = cheerio.load(dataIn);

  // Extract data from the table
  const data = [];
  $("table tr").each((index, row) => {
    // Skip the header row
    if (index === 0) return;
    const columns = $(row).find("td");
    const hotelname = $(columns[0]).text().trim();
    const distance = $(columns[1]).text().trim();
    const address = $(columns[2]).text().trim();
    const rating = $(columns[3]).text().trim();

    data.push({
      hotelname,
      distance,
      address,
      rating,
    });
  });
  return data;
};
