const cheerio = require("cheerio");
const _ = require("lodash");

exports.itineraryExtract = (inputdata) => {
  const startTime = performance.now();
  // Load the HTML string into Cheerio
  const $ = cheerio.load(inputdata);
  // Extract the itinerary information
  const itinerary = [];

  // Find day elements and iterate over them
  $("h2").each((index, element) => {
    const day = $(element).text();
    const activities = [];

    $(element)
      .nextUntil("h2", "h3")
      .each((index, element) => {
        const activity = $(element).text();
        const $ul = $(element).next("ul");
        const time = $ul.find("li:nth-child(1)").text();
        const location = $ul.find("li:nth-child(2)").text();
        const travelTime = $ul.find("li:nth-child(3)").text();
        // console.log({
        //   activity,
        //   time,
        //   location,
        //   travelTime,
        // });
        activities.push({
          do: activity,
          time: _.trim(_.replace(time, "Time:", "")),
          location: _.trim(_.replace(location, "Location:", "")),
          traveltime: travelTime?.includes("Travel Time by Taxi:")
            ? _.trim(_.replace(travelTime, "Travel Time by Taxi:", ""))
            : travelTime?.includes("Travel Time:")
            ? _.trim(_.replace(travelTime, "Travel Time:", ""))
            : "-",
        });
      });
    itinerary.push({
      day: day,
      activities: activities,
    });
  });

  const _filter = _.map(itinerary, (day) => {
    const filteredActivities = _.reject(day.activities, {
      do: "",
      time: "",
      location: "",
      travelTime: "",
    });
    return { ...day, activities: filteredActivities };
  });

  const endTime = performance.now();
  const executionTimeSec = (endTime - startTime) / 1000;
  const executionTimeMin = Math.floor(executionTimeSec / 60);
  const remainingSeconds = executionTimeSec % 60;

  console.log(
    `Extarct Total time min ${Math.floor(executionTimeMin)} sec ${Math.floor(remainingSeconds)}`
  );

  return _filter;
};

exports.itineraryInfo = (inputdata) => {
  const $ = cheerio.load(inputdata);

  const title = $("h1").text();
  const about = $("p").text();

  return {
    title: title,
    about: about,
  };
};

exports.itineraryDiffHTML = (inputdata) => {
  const $ = cheerio.load(inputdata);
  const days = [];

  $("h2").each((index, element) => {
    const dayTitle = $(element).text();
    const items = [];

    $(element)
      .next("ul")
      .find("li")
      .each((index, item) => {
        const itemText = $(item).text();
        items.push(itemText);
      });

    days.push({
      title: dayTitle,
      items: items,
    });
  });
  return days;
};
