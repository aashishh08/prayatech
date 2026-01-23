export const windowInfo = () => {
  const windowin = window.clientInformation;
  return {
    language: windowin?.language,
    system: windowin?.userAgentData?.platform,
  };
};
