require("dotenv").config();

exports.config = {
  BACKEND_PORT: 2000,
  OPENAI_KEY: process.env.OPEN_AI_KEY || process.env.OPENAI_KEY,
  LOCATION: process.env.LOCATION || "Paris",
};
