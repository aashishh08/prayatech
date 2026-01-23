export const getAuth = () => {
  try {
    const auth = localStorage.getItem("travelguider");
    const parse = JSON.parse(auth);
    return parse;
  } catch (error) {
    return;
  }
};
