export const gmtTime = () => {
  const date = new Date();
  const options = { timeZoneName: "short" };
  const timeZone = new Intl.DateTimeFormat("en-US", options)
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName").value;

  return timeZone;
};
