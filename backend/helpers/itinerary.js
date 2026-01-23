const cheerio = require("cheerio");
const _ = require("lodash");

exports.itineraryExtract = (inputdata) => {
    // return inputdata
    // Load the HTML into Cheerio
    const $ = cheerio.load(inputdata);

    // Extract data from the table
    const data = [];
    $("table tr").each((index, row) => {
        // Skip the header row
        if (index === 0) return;

        const columns = $(row).find("td");
        const day = $(columns[0]).text().trim();
        const destination = $(columns[1]).text().trim();
        const description = $(columns[2]).text().trim();
        // const activities = _.split($(columns[3]).text().trim(), '\n').map(_.trim).map((item) => {
        //     return { place: item }
        // })
        // const taxi = $(columns[4]).text().trim();

        // const itemactivity = _.map(activities, (itemI, indexI) => {
        //     let itemFound = false;
        //     let value = ""
        //     let time = ""

        //     for (let i = itemI.length - 1; i >= 0; i--) {
        //         if (itemI[i] === ":") itemFound = true
        //         if (!itemFound) value = itemI[i] + value
        //         if (itemFound) time = itemI[i] + time
        //     }
        //     const splittime = time.split("-")

        //     const start = splittime[0].trim()
        //     let end = splittime[1].trim()
        //     const place = value.trim()

        //     // Remove the last colon using slice
        //     if (end.endsWith(":")) {
        //         end = end.slice(0, -1);
        //     }

        //     return {
        //         start,
        //         end,
        //         place
        //     }
        // })

        // const itemactivity = _.map(activities, (itemI, indexI) => {
        //     const split = itemI.split("(")
        //     let place = split[0].trim()
        //     let time = split[1].trim().slice(0, -1).split("-")[0].trim()
        //     // let timestart = time[0].trim()
        //     // let timeend = time[1].trim()

        //     return {
        //         time,
        //         place
        //     }
        // })

        data.push({
            day,
            destination,
            description: description,
            activities,
            taxi
        });
    });
    return data;
};